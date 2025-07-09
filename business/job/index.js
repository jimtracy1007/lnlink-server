const { WALLET_STATE_CODE } = require("@constants/index")
const { getWalletService } = require("../common/index")
const { getTerminalStatus } = require("../service/litdService")

const linkCache = require("../utils/linkCache")
const linkEvent = require("../utils/linkEvent")
const Logger = require("../utils/log4js.js")
const addFederationJob = require("./lnd/addFederationServer")
const checkInvoice = require("./lnd/checkInvoice")
const connectPeer = require("./lnd/connectPeer")
const {
  listenerBakeTaprootEvent,
  listenerBakeLoopEvent,
  listenerStartLitdEvent,
  listenerListenNostrEvent,
  listenerInitAccountEvent,
} = require("./lnd/customEvent")
const invoiceChange = require("./lnd/invoiceChange")
const LitdJobManager = require("./lnd/LitdJobManager")
const { listenerRgbStartEvent } = require("./rgb/customEvent")

const logger = new Logger("job")
const REST_RETRY_TIME = 3000
const MAX_RETRIES = 5

// Store current instance references for proper cleanup
let currentJobManager = null

// Track first successful run for each task to reduce log noise
const taskFirstRunMap = new Map()

// Task Configuration
const TASK_CONFIG = {
  connectPeer: {
    name: "cron_connect_peer",
    schedule: "*/3 * * * *",
    task: connectPeer,
    priority: 3,
    dependencies: [],
    description: "Periodically connect to peer nodes",
  },
  addFederation: {
    name: "cron_add_federation",
    schedule: "*/3 * * * *",
    task: addFederationJob,
    priority: 4,
    dependencies: [],
    description: "Periodically add federation servers",
  },
  checkInvoice: {
    name: "cron_check_invoice",
    schedule: "*/10 * * * * *",
    task: checkInvoice,
    priority: 5,
    dependencies: [],
    description: "Periodically check invoice status",
  },
}

// State Machine Configuration
const STATE_MACHINE = {
  [WALLET_STATE_CODE.SERVER_ACTIVE]: (jobManager) => {
    // Then add server active specific tasks
    jobManager.addCronTask(
      TASK_CONFIG.connectPeer.name,
      TASK_CONFIG.connectPeer.schedule,
      TASK_CONFIG.connectPeer.task,
    )
    jobManager.addCronTask(
      TASK_CONFIG.addFederation.name,
      TASK_CONFIG.addFederation.schedule,
      TASK_CONFIG.addFederation.task,
    )
    jobManager.addCronTask(
      TASK_CONFIG.checkInvoice.name,
      TASK_CONFIG.checkInvoice.schedule,
      TASK_CONFIG.checkInvoice.task,
    )
  },
}

// Clean up all resources
function cleanupAllResources() {
  // Clean up job manager
  if (currentJobManager) {
    currentJobManager.cleanup()
    currentJobManager = null
  }
  // Clear cache
  linkCache.del("walletState")
  // Reset task first run tracking
  taskFirstRunMap.clear()
}

// Error handling function
async function handleJobError(jobManager, error, retryCount) {
  console.error(
    `Job error occurred (attempt ${retryCount + 1}/${MAX_RETRIES}):`,
    error,
  )

  // Cleanup all tasks and subscriptions
  cleanupAllResources()

  if (retryCount < MAX_RETRIES) {
    const delay = REST_RETRY_TIME * 2 ** retryCount
    logger.info(`Retrying in ${delay}ms...`)
    await new Promise(resolve => setTimeout(resolve, delay))
    return true
  }
  else {
    logger.error("Max retries reached, manual intervention required")
    // Add alert notification mechanism here
    return false
  }
}

async function onStartJobs() {
  let retryCount = 0

  try {
    const { walletStateService } = await getWalletService()
    const initJobs = async () => {
      const jobManager = new LitdJobManager({ walletStateService })

      // Start state monitoring
      jobManager.startStateMonitoring()

      // Handle state changes
      jobManager.on("state_changed", ({ state }) => {
        logger.info(`State changed:${state}`)
        linkCache.set("walletState", state)
        STATE_MACHINE[state]?.(jobManager)
        if (state === WALLET_STATE_CODE.SERVER_ACTIVE) {
          linkEvent.emit("bakeTapdMacaroon")
        }
      })

      // Handle invoice updates
      jobManager.on("invoice_update", (invoice) => {
        invoiceChange(invoice)
      })

      // Error handling
      jobManager.on("state_error", async (error) => {
        const shouldRetry = await handleJobError(jobManager, error, retryCount)
        if (shouldRetry) {
          retryCount++
          onStartJobs()
        }
      })

      jobManager.on("invoice_error", async (error) => {
        const shouldRetry = await handleJobError(jobManager, error, retryCount)
        if (shouldRetry) {
          retryCount++
          onStartJobs()
        }
      })

      // Monitor task execution status
      Object.values(TASK_CONFIG).forEach((config) => {
        jobManager.on(`task_success:${config.name}`, async (result) => {
          try {
            // Only log success message on first run to reduce console noise
            if (!taskFirstRunMap.has(config.name)) {
              taskFirstRunMap.set(config.name, true)

              // Handle result if it's a Promise
              if (result && typeof result.then === "function") {
                const resolvedResult = await result
                logger.info(
                  resolvedResult
                    ? `Task ${config.name} completed successfully (first run): ${resolvedResult}`
                    : `Task ${config.name} completed successfully (first run)`,
                )
              }
              else {
                logger.info(
                  result
                    ? `Task ${config.name} completed successfully (first run): ${result}`
                    : `Task ${config.name} completed successfully (first run)`,
                )
              }
            }
            // For subsequent runs, only log if there's a meaningful result to show
            else if (result && result !== true && result !== undefined) {
              if (result && typeof result.then === "function") {
                const resolvedResult = await result
                if (resolvedResult && resolvedResult !== true) {
                  logger.debug(`Task ${config.name}: ${resolvedResult}`)
                }
              }
              else {
                logger.debug(`Task ${config.name}: ${result}`)
              }
            }
          }
          catch (err) {
            logger.error(
              `Error handling success result for task ${config.name}:`,
              err,
            )
          }
        })

        jobManager.on(`task_error:${config.name}`, (error) => {
          logger.error(`Task ${config.name} failed:`, error)
        })
      })

      return jobManager
    }

    // Cleanup any existing resources before initializing
    cleanupAllResources()

    // Initialize and save job manager
    currentJobManager = await initJobs()

    retryCount = 0 // Reset retry counter
  }
  catch (error) {
    console.log("Failed to start jobs:", error)

    if (retryCount < MAX_RETRIES) {
      retryCount++
      const delay = REST_RETRY_TIME * 2 ** retryCount
      logger.info(`Retrying in ${delay}ms...`)
      setTimeout(() => onStartJobs(), delay)
    }
    else {
      logger.error("Max retries reached, manual intervention required")
      // Add alert notification mechanism here
    }
  }
}

async function startLndJobs() {
  try {
    const terminalStatus = await getTerminalStatus()

    const litdStatus = terminalStatus.find(item => item.service_name === "litd")?.status
    console.log("🚀 ~ startLndJobs ~ terminalStatus:", litdStatus)
    if (
      litdStatus !== "Stopped" && litdStatus !== "Not Responding"
    ) {
      logger.info("Starting litd service...")

      cleanupAllResources()
      // Start main tasks
      logger.info("Starting jobs...")
      await onStartJobs()
    }
    else {
      logger.info("litd service is not running, skipping jobs...")
    }
  }
  catch (error) {
    logger.error("Failed to start jobs:", error)
    setTimeout(() => startLndJobs(), 5 * 1000)
  }
}

function initJobListener() {
  listenerListenNostrEvent()
  listenerInitAccountEvent()
  listenerBakeTaprootEvent()
  listenerBakeLoopEvent()
  listenerStartLitdEvent(startLndJobs)
  listenerRgbStartEvent()
}
// Graceful shutdown function for external use
startLndJobs.shutdown = async () => {
  logger.info("Shutting down jobs...")
  cleanupAllResources()
  logger.info("Jobs shutdown complete")
}

process.on("SIGINT", () => {
  logger.info("SIGINT received, shutting down jobs...")
  startLndJobs.shutdown()
  process.exit(0)
})

module.exports = initJobListener
