const { getLNDConfigJson } = require("../common/index.js")
const Logger = require("../utils/log4js.js")

const logger = new Logger("init")
function logConfigInfo() {
  let lndConfig = null
  try {
    lndConfig = getLNDConfigJson()
  }
  catch (e) {
    logger.warn(`logConfigInfo: ${e.message}`)
  }
  const CONFIG = {
    NOSTR_RELAY_URI: process.env.NOSTR_RELAY_URI,
    NETWORK: process.env.LIT_NETWORK,
    GRPC_HOST: process.env.GRPC_HOST,
    SERVICENAME: process.env.LIT_NAME,
    REMOTE_NODE: process.env.NOSTR_NODE_NPUBKEY,
    OWNER: lndConfig?.owner,
    NODE_ADDR: lndConfig?.nodeAddr,
  }
  logger.info(`LN_CONFIG: ${JSON.stringify(CONFIG)}`)
}
module.exports = logConfigInfo
