const { WALLET_STATE_CODE } = require("@constants/index")
const { getWalletService, getWalletState } = require("../../common/index.js")
const { sleep } = require("../../utils/index.js")
const linkCache = require("../../utils/linkCache.js")
const Logger = require("../../utils/log4js.js")
const listenerInvoice = require("./invoiceChange.js")

const logger = new Logger("job")
let isStateListener = false
let invoiceListenerStarted = false
let invoiceCleanupFunction = null
let stateStreamRef = null
const RESTART_DELAY = 5000

/**
 * Safely stop the invoice listener
 */
function stopInvoiceListener() {
  if (invoiceListenerStarted) {
    logger.info("Stopping invoice listener")

    // First try using the cleanup function if available
    if (typeof invoiceCleanupFunction === "function") {
      try {
        invoiceCleanupFunction()
        logger.info("Invoice listener stopped via cleanup function")
      }
      catch (err) {
        logger.warn(`Error while calling invoice cleanup function: ${err.message}`)
        // Fallback to stopListener
        listenerInvoice.stopListener()
      }
    }
    else {
      // Use the static stopListener method as fallback
      listenerInvoice.stopListener()
    }

    invoiceCleanupFunction = null
    invoiceListenerStarted = false
  }
}

/**
 * Clean up resources before restarting or exiting
 */
function cleanup() {
  if (stateStreamRef) {
    try {
      stateStreamRef.cancel()
      logger.info("State stream canceled during cleanup")
    }
    catch (err) {
      logger.warn(`Failed to cancel state stream: ${err.message}`)
    }
    stateStreamRef = null
  }

  stopInvoiceListener()
  isStateListener = false
}

async function listenerLndState() {
  try {
    const { walletStateService } = getWalletService()
    if (!isStateListener) {
      logger.info("Starting LND state listener")
      await getWalletState(false)
      const stateStream = walletStateService.subscribeState({})
      stateStreamRef = stateStream
      isStateListener = true

      stateStream.on("data", async (response) => {
        logger.info(`Job listenerLndState Received state event: ${response.state}`)
        linkCache.set("walletState", response.state)

        // Management of invoice listener based on LND state
        if (response.state === WALLET_STATE_CODE.SERVER_ACTIVE) {
          // Start invoice listener if LND is active and listener not yet started
          if (!invoiceListenerStarted) {
            logger.info("LND state is active, starting invoice listener")
            try {
              invoiceCleanupFunction = await listenerInvoice()
              invoiceListenerStarted = true
              logger.info("Invoice listener started successfully")
            }
            catch (err) {
              logger.error(`Failed to start invoice listener: ${err.message}`)
              invoiceListenerStarted = false
              invoiceCleanupFunction = null
            }
          }
        }
        else {
          // Stop invoice listener when LND is not active
          if (invoiceListenerStarted) {
            logger.info(`LND state changed to ${response.state}, stopping invoice listener`)
            stopInvoiceListener()
          }
        }
      })

      stateStream.on("status", (status) => {
        logger.error(`State stream status--->${status}`)
      })

      stateStream.on("end", async () => {
        logger.info("Job listenerLndState State stream ended, attempting to restart...")
        cleanup()
        await sleep(RESTART_DELAY)
        listenerLndState()
      })

      stateStream.on("error", async (error) => {
        logger.error(`Job listenerLndState State stream error: ${error.message}`)
        cleanup()
        await sleep(RESTART_DELAY)
        listenerLndState()
      })
    }
    else {
      logger.warn("Job listenerLndState skip reason: listenerLndState already running.")
    }
  }
  catch (e) {
    logger.warn(`Job listenerLndState subscribeState: ${e.message}`)
    cleanup()
    await sleep(RESTART_DELAY)
    listenerLndState()
  }
}

// Handle graceful shutdown
process.on("SIGTERM", () => {
  logger.info("SIGTERM received, cleaning up...")
  cleanup()
  process.exit(0)
})

process.on("SIGINT", () => {
  logger.info("SIGINT received, cleaning up...")
  cleanup()
  process.exit(0)
})

module.exports = listenerLndState
