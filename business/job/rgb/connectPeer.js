const { getConfig } = require("@business/common/getConfig.js")

const config = getConfig()
const { isConnectPeer, getNodeState, connectPeer } = require("@business/service/rgb")
const Logger = require("@business/utils/log4js")
const { WALLET_STATE_CODE } = require("@constants/index")

const logger = new Logger("job")
async function callConnectPeer() {
  try {
    const { RGB_REMOTE_NODE_PUBKEY, RGB_REMOTE_NODE_HOST } = config
    if (!RGB_REMOTE_NODE_PUBKEY || !RGB_REMOTE_NODE_HOST) {
      throw new Error(
        "RGB_REMOTE_NODE_PUBKEY or RGB_REMOTE_NODE_HOST is not set",
      )
    }
    const nodeState = await getNodeState()
    if (nodeState.state !== WALLET_STATE_CODE.SERVER_ACTIVE) {
      logger.info(`RGB node state is ${nodeState.state}, will try to connect peer after state is ${WALLET_STATE_CODE.SERVER_ACTIVE}`)
      return
    }
    const { is_connected } = await isConnectPeer({
      pubkey: RGB_REMOTE_NODE_PUBKEY,
      host: RGB_REMOTE_NODE_HOST,
    })
    if (!is_connected) {
      await connectPeer({
        pubkey: RGB_REMOTE_NODE_PUBKEY,
        host: RGB_REMOTE_NODE_HOST,
      })
    }
    logger.info(`Job connectPeer success.`)
  }
  catch (error) {
    logger.error(`Job connectPeer error: ${error}`)
  }
}

module.exports = callConnectPeer
