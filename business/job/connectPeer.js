const cron = require("node-cron")
const { isLndInitialized, getLightningService } = require("../common/index")
const { isConnectPeer } = require("../service/lndService")
const Logger = require("../utils/log4js")

const logger = new Logger("job")
async function connectPeer() {
  const NODE_PUBKEY = process.env.NOSTR_NODE_NPUBKEY
  const HOST = process.env.NOSTR_NODE_HOST
  if (!process.env.NOSTR_NODE_NPUBKEY || !process.env.NOSTR_NODE_HOST) {
    throw new Error("Remote peer info is not set yet.")
  }
  const isConnected = await isConnectPeer({})

  logger.info(`Job connectPeer status: ${isConnected}`)
  if (!isConnected) {
    const lightningService = getLightningService()
    await lightningService.connectPeer({
      addr: {
        pubkey: NODE_PUBKEY,
        host: HOST,
      },
      perm: true,
      timeout: 30,
    })
    logger.info(`Job connectPeer success.`)
  }
  else {
    logger.info(`Job connectPeer success.`)
  }
}

function executeConnectPeerJob() {
  cron.schedule("*/3 * * * *", async () => {
    try {
      const isInitialized = await isLndInitialized()

      if (isInitialized) {
        logger.info("Job connectPeer isInitialized")
        await connectPeer()
      }
      else {
        logger.info("Job connectPeer skip reason: LND not initialized yet.")
      }
    }
    catch (error) {
      logger.warn(`Job connectPeer schedule error: ${error.message}`)
    }
  })
}
module.exports = executeConnectPeerJob
