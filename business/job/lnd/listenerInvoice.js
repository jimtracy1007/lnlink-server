const {
  INVOICE_STATUS,
  ACCOUNT_TYPE,
  NWC_PERMISSIONS,
  WALLET_STATE_CODE,
} = require("@constants/index")
const { getLightningService, getWalletState } = require("../../common/index")
const {
  getBuyFlashAccountAsset,
} = require("../../service/buyFlashAccountService")
const {
  updateTransactionByFilter,
  getTransactionUser,
  insertLnLinkOrder,
  getLnlinkUser,
} = require("../../service/dbService")
const { generateLnlink } = require("../../service/nwcService")
const { sleep } = require("../../utils")
const Logger = require("../../utils/log4js.js")

const logger = new Logger("job")
const dayjs = require("dayjs")

// Maximum retry attempts for operations
const MAX_RETRIES = 3
const OPERATION_TIMEOUT = 30 * 1000 // 30 seconds timeout for operations

// Mutex to prevent concurrent execution
const mutex = {
  locked: false,
  async acquire() {
    if (this.locked)
      return false
    this.locked = true
    return true
  },
  release() {
    this.locked = false
  },
}

/**
 * Process invoice and create flash account for user
 * @param {object} invoice - The invoice object
 * @param {number} retryCount - Current retry count
 * @returns {Promise<boolean>} Success status
 */
async function createFlashAccountForUser(invoice, retryCount = 0) {
  try {
    const transactionUser = await getTransactionUser({
      invoice: invoice.payment_request,
    })
    console.log("🚀 ~ createFlashAccountForUser ~ memo:", invoice.memo)
    if (!transactionUser) {
      logger.info(`Job listenerInvoice add_index: ${invoice.add_index}`)
      return false
    }

    if (
      transactionUser.status !== INVOICE_STATUS.SETTLED
      || transactionUser.account_type !== ACCOUNT_TYPE.FLASH_REGISTER
    ) {
      logger.warn(
        `Job listenerInvoice createFlashAccountForUser transactionInvoice: ${invoice.payment_request} is not paid yet or incorrect account type`,
      )
      return false
    }

    const amount = transactionUser.amount
    const { id: asset_id } = await getBuyFlashAccountAsset()
    const memo = JSON.parse(invoice.memo || "{}")

    const { pubkey, flash_account_url } = await generateLnlink({
      asset_id,
      permissions: NWC_PERMISSIONS,
      account_type: memo.account_type,
      social_id: memo.social_id,
      name: memo.name,
      decimal_auth_limit: amount,
      expire_time: dayjs().add(1, "month").unix(),
      parent_pubkey: null,
    })

    if (!pubkey) {
      throw new Error("Failed to generate pubkey")
    }

    const insertUserInfo = await getLnlinkUser({
      pubkey,
      include_expired: true,
    })

    const insertRet = await insertLnLinkOrder({
      transaction_id: transactionUser.id,
      user_id: insertUserInfo.id,
    })

    if (!insertRet) {
      throw new Error("Failed to insert LnLink order")
    }

    // Create tweet text
    const tweetText = `I've created a Flash account for you using LN Node and authorized a budget. Come and experience it!~@${
      memo.social_id || memo.name
    } ${flash_account_url}`

    logger.info(
      `Job listenerInvoice createFlashAccountForUser success: ${tweetText}`,
    )

    return true
  }
  catch (e) {
    logger.error(
      `Job listenerInvoice createFlashAccountForUser error: ${e.message}`,
    )

    // Implement retry logic with backoff
    if (retryCount < MAX_RETRIES) {
      const backoffTime = 2 ** retryCount * 1000
      logger.info(
        `Retrying createFlashAccountForUser in ${backoffTime}ms (attempt ${
          retryCount + 1
        }/${MAX_RETRIES})`,
      )
      await sleep(backoffTime)
      return createFlashAccountForUser(invoice, retryCount + 1)
    }

    return false
  }
}

// Track active streams to ensure proper cleanup
let activeInvoiceStream = null

/**
 * Add timeout to a promise
 * @param {Promise} promise - The promise to add timeout to
 * @param {number} ms - Timeout in milliseconds
 * @param {string} errorMessage - Error message on timeout
 * @returns {Promise} Promise with timeout
 */
function promiseWithTimeout(promise, ms, errorMessage) {
  const timeout = new Promise((_, reject) => {
    const id = setTimeout(() => {
      clearTimeout(id)
      reject(new Error(errorMessage))
    }, ms)
  })
  return Promise.race([promise, timeout])
}

/**
 * Safely clean up the invoice stream
 */
function safelyCleanupStream() {
  if (activeInvoiceStream) {
    try {
      activeInvoiceStream.cancel()
      logger.info("Invoice stream canceled during cleanup")
    }
    catch (err) {
      logger.warn(`Failed to cancel invoice stream: ${err.message}`)
    }
    activeInvoiceStream = null
  }
  mutex.release()
}

/**
 * Listen for invoice updates
 * @returns {Promise<Function>} Cleanup function
 */
async function listenerInvoice() {
  // Use mutex to prevent concurrent execution
  if (!(await mutex.acquire())) {
    logger.warn("Invoice listener is already running, skipping this call")
    return () => logger.info("No-op cleanup as listener wasn't started by this call")
  }

  try {
    logger.info(
      `Job listenerInvoice started at ${dayjs().format("YYYY-MM-DD HH:mm:ss")}`,
    )

    // Check wallet state once initially
    const state = await promiseWithTimeout(
      getWalletState(false),
      OPERATION_TIMEOUT,
      "Wallet state check timed out",
    )

    if (state !== WALLET_STATE_CODE.SERVER_ACTIVE) {
      logger.warn(
        `Job listenerInvoice: ${state}, cannot start with non-active state`,
      )
      mutex.release()
      return () => {}
    }

    const lightningService = getLightningService()

    // Clean up any existing stream before creating a new one
    if (activeInvoiceStream) {
      try {
        activeInvoiceStream.cancel()
      }
      catch (err) {
        logger.warn(`Failed to cancel previous invoice stream: ${err.message}`)
      }
      activeInvoiceStream = null
    }

    const invoiceStream = lightningService.subscribeInvoices({})
    activeInvoiceStream = invoiceStream

    invoiceStream.on("data", async (invoice) => {
      try {
        logger.debug(`Received invoice event: ${invoice.add_index}, state: ${invoice.state}`)

        const transactionType = "incoming"
        const updateParams = {
          add_index: invoice.add_index,
          create_at: Number(invoice.creation_date),
          expire_at: Number(invoice.creation_date) + Number(invoice.expiry),
          status: INVOICE_STATUS[invoice.state],
          description_hash: invoice.description_hash?.toString("hex"),
          preimage: invoice.r_preimage?.toString("hex"),
          type: transactionType,
        }

        if (invoice.state === "SETTLED") {
          updateParams.settled_at = Number(invoice.settle_date)
        }

        // Use Promise.all to wait for both operations to complete
        await Promise.all([
          promiseWithTimeout(
            updateTransactionByFilter(updateParams),
            OPERATION_TIMEOUT,
            "Update transaction operation timed out",
          ).catch((e) => {
            logger.error(
              `Job listenerInvoice updateTransactionByFilter error: ${e.message}`,
            )
          }),
          invoice.state === "SETTLED"
            ? promiseWithTimeout(
                createFlashAccountForUser(invoice),
                OPERATION_TIMEOUT * 2, // Longer timeout for account creation
                "Create flash account operation timed out",
              )
            : Promise.resolve(false),
        ])
      }
      catch (err) {
        logger.error(`Error processing invoice data: ${err.message}`)
      }
    })

    invoiceStream.on("end", async () => {
      logger.info("Invoice stream ended normally")
      safelyCleanupStream()
    })

    invoiceStream.on("error", async (error) => {
      logger.error(`Job listenerInvoice error: ${error.message}`)
      safelyCleanupStream()
    })

    // Return cleanup function
    return () => {
      logger.info("Invoice listener cleanup called")
      safelyCleanupStream()
    }
  }
  catch (e) {
    logger.error(`Job listenerInvoice initialization error: ${e.message}`)
    safelyCleanupStream()
    throw e
  }
}

// Function to forcibly stop the invoice listener
listenerInvoice.stopListener = function () {
  logger.info("Explicit stop of invoice listener requested")
  safelyCleanupStream()
}

module.exports = listenerInvoice
