const { writeLNDConfig, getLNDConfigJson } = require("@business/common")
const { getConfig, initConfig } = require("@business/common/getConfig.js")
const linkEvent = require("@business/utils/linkEvent")
const Logger = require("@business/utils/log4js.js")
const {
  nip19,
  getPublicKey,
  generatePrivateKey,
} = require("nostr-tools")

const logger = new Logger("init")

const config = getConfig()
const { LINK_NOSTR_RELAY_URI } = config

async function initOwner() {
  try {
    const owner = config.LINK_OWNER
    const lndConfig = getLNDConfigJson()
    if (lndConfig?.owner) {
      logger.warn("initOwnerNostrAddr owner is already set,skip")
      linkEvent.emit("initAccount")
      return lndConfig
    }
    if (!owner) {
      logger.warn("initOwnerNostrAddr owner is null,skip")
      return
    }
    if (!/^npub[a-z0-9]{59,}$/.test(owner)) {
      logger.warn("initOwnerNostrAddr owner format error,skip")
      return
    }
    const sk = generatePrivateKey()
    const pubkey = nip19.npubEncode(getPublicKey(sk))
    const data = {
      owner,
      wrappersk: sk,
      nodeAddr: pubkey,
      relayUri: LINK_NOSTR_RELAY_URI,
      registe: false,
      isWalletInitialized: false,
    }
    writeLNDConfig(data)
    await initConfig()
    linkEvent.emit("initAccount")
    const ret = getLNDConfigJson()
    return ret
  }
  catch (e) {
    console.error(e)
  }
}
module.exports = initOwner
