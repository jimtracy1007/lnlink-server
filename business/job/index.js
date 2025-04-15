const { WALLET_STATE_CODE } = require("@constants/index")
const { getWalletService } = require("../common/index")
const { getTerminalStatus } = require("../service/litdService")

const linkCache = require("../utils/linkCache")
const Logger = require("../utils/log4js.js")
const addFederationJob = require("./addFederationServer")
const connectPeer = require("./connectPeer")
const JobManager = require("./jobManager")
const checkInvoice = require("./lnd/checkInvoice")
const { listenerBakeTaprootEvent, listenerBakeLoopEvent, listenerStartLitdEvent, listenerListenNostrEvent, listenerInitAccountEvent } = require("./lnd/customEvent")
const invoiceChange = require("./lnd/invoiceChange")
// const sendAtMessage = require("./sendAtMsg")

const logger = new Logger("job")
const REST_RETRY_TIME = 3000
const MAX_RETRIES = 5

// Store current instance references for proper cleanup
let currentJobManager = null

// Task Configuration
const TASK_CONFIG = {
  // register: {
  //   name: "cron_register",
  //   schedule: "*/3 * * * *",
  //   task: registerLnd,
  //   priority: 1,
  //   dependencies: [],
  //   description: "Periodically register LND service",
  // },
  // sendAtMessage: {
  //   name: "cron_send_at_message",
  //   schedule: "*/5 * * * *",
  //   task: sendAtMessage,
  //   priority: 2,
  //   dependencies: [],
  //   description: "Periodically send @ messages",
  // },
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
    schedule: "*/5 * * * *",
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
  // [WALLET_STATE_CODE.RPC_ACTIVE]: (jobManager) => {
  // Tasks for RPC active state
  /* jobManager.addCronTask(
      TASK_CONFIG.register.name,
      TASK_CONFIG.register.schedule,
      TASK_CONFIG.register.task,
    ) */
  /* jobManager.addCronTask(
      TASK_CONFIG.sendAtMessage.name,
      TASK_CONFIG.sendAtMessage.schedule,
      TASK_CONFIG.sendAtMessage.task,
    ) */
  // },
  [WALLET_STATE_CODE.SERVER_ACTIVE]: (jobManager) => {
    // Tasks for server active state (includes RPC active tasks as well)
    // First add RPC active tasks
    /* jobManager.addCronTask(
      TASK_CONFIG.register.name,
      TASK_CONFIG.register.schedule,
      TASK_CONFIG.register.task,
    ) */
    /* jobManager.addCronTask(
      TASK_CONFIG.sendAtMessage.name,
      TASK_CONFIG.sendAtMessage.schedule,
      TASK_CONFIG.sendAtMessage.task,
    ) */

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
}

// Error handling function
async function handleJobError(jobManager, error, retryCount) {
  logger.error(`Job error occurred (attempt ${retryCount + 1}/${MAX_RETRIES}):`, error)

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
      const jobManager = new JobManager({ walletStateService })

      // Start state monitoring
      jobManager.startStateMonitoring()

      // Handle state changes
      jobManager.on("state_changed", ({ state }) => {
        logger.info(`State changed:${state}`)
        linkCache.set("walletState", state)
        STATE_MACHINE[state]?.(jobManager)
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
            // Handle result if it's a Promise
            if (result && typeof result.then === "function") {
              const resolvedResult = await result
              logger.info(resolvedResult ? `Task ${config.name} completed successfully: ${resolvedResult}` : `Task ${config.name} completed successfully`)
            }
            else {
              logger.info(result ? `Task ${config.name} completed successfully: ${result}` : `Task ${config.name} completed successfully`)
            }
          }
          catch (err) {
            logger.error(`Error handling success result for task ${config.name}:`, err)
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

async function startJobs() {
  try {
    const terminalStatus = await getTerminalStatus()

    if (terminalStatus.find(item => item.service_name === "litd")?.status === "Running") {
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
    console.log("🚀 ~ startJobs ~ error:", error)
    logger.error("Failed to start jobs:", error)
    setTimeout(() => startJobs(), 5 * 1000)
  }
}

function initJobListener() {
  listenerBakeTaprootEvent()
  listenerBakeLoopEvent()
  listenerStartLitdEvent(startJobs)
  listenerListenNostrEvent()
  listenerInitAccountEvent()
}
// Graceful shutdown function for external use
startJobs.shutdown = async () => {
  logger.info("Shutting down jobs...")
  cleanupAllResources()
  logger.info("Jobs shutdown complete")
}

process.on("SIGINT", () => {
  logger.info("SIGINT received, shutting down jobs...")
  startJobs.shutdown()
  process.exit(0)
})

module.exports = initJobListener
