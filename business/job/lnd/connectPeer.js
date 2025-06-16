const { getConfig } = require("@business/common/getConfig.js")

const config = getConfig()
const { isLndInitialized, getLightningService } = require("@business/common/index")
const { isConnectPeer } = require("@business/service/lndService")
const Logger = require("@business/utils/log4js")

const logger = new Logger("job")
async function connectPeer() {
  const isInitialized = await isLndInitialized()
  if (!isInitialized) {
    logger.info("Job connectPeer skip reason: LND not initialized yet.")
    return
  }

  const { LINK_NOSTR_NODE_NPUBKEY, LINK_NOSTR_NODE_HOST } = config
  if (!LINK_NOSTR_NODE_NPUBKEY || !LINK_NOSTR_NODE_HOST) {
    throw new Error("Remote peer info is not set yet.")
  }
  const isConnected = await isConnectPeer({})

  logger.info(`Job connectPeer status: ${isConnected}`)
  if (!isConnected) {
    const lightningService = getLightningService()
    await lightningService.connectPeer({
      addr: {
        pubkey: LINK_NOSTR_NODE_NPUBKEY,
        host: LINK_NOSTR_NODE_HOST,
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

module.exports = connectPeer
