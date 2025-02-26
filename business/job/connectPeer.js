// jobs/lndJob.js
const cron = require("node-cron")
const { isLndInitialized, getLightningService } = require("../common/index")
const { isConnectPeer } = require("../service/lndService")
const Logger = require("../utils/log4js")

const logger = new Logger("connectPeer")
async function connectPeer() {
  const NODE_PUBKEY = process.env.NOSTR_NODE_NPUBKEY
  const HOST = process.env.NOSTR_NODE_HOST
  if (!process.env.NOSTR_NODE_NPUBKEY || !process.env.NOSTR_NODE_HOST) {
    throw new Error("Remote peer info is not set yet.")
  }
  const isConnected = await isConnectPeer({})
  logger.info(`√ loopConnectPeer ~ isConnected:${!!isConnected}`)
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
    logger.info(`√Task LoopConnectPeer success.`)
  }
  else {
    logger.info(`√ Remote peer is connected,will recheck after 1 min`)
  }
}

function executeConnectPeerJob() {
  cron.schedule("*/3 * * * *", async () => {
    try {
      const isInitialized = await isLndInitialized()

      if (isInitialized) {
        console.log("LND Initialized. Executing task...")
        await connectPeer()
      }
      else {
        console.log("LND not initialized yet. Skipping task...")
      }
    }
    catch (error) {
      console.error("Error checking LND initialization:", error)
    }
  })
}
module.exports = executeConnectPeerJob
