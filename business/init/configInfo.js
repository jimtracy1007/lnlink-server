const { getConfig } = require("@business/common/getConfig.js")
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
  const config = getConfig()
  const { LINK_NOSTR_RELAY_URI, LIT_NETWORK, LINK_GRPC_HOST, LIT_NAME, LINK_NOSTR_NODE_NPUBKEY, LINK_LNFI_NODE_SITE_URL, LINK_NOSTR_NODE_HOST, LINK_UNISERVE_SERVER_HOST, LINK_LNFI_NODE_API_BASE_URL, LINK_ORACLE_SERVER_HOST } = config
  const CONFIG = {
    LINK_NOSTR_RELAY_URI,
    LIT_NETWORK,
    LINK_GRPC_HOST,
    LIT_NAME,
    LINK_NOSTR_NODE_NPUBKEY,
    LINK_LNFI_NODE_SITE_URL,
    LINK_NOSTR_NODE_HOST,
    LINK_UNISERVE_SERVER_HOST,
    LINK_LNFI_NODE_API_BASE_URL,
    LINK_ORACLE_SERVER_HOST,
    OWNER: lndConfig?.owner,
    NODE_ADDR: lndConfig?.nodeAddr,
  }
  logger.info(`LN_CONFIG: ${JSON.stringify(CONFIG)}`)
}
module.exports = logConfigInfo
