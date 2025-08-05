const { writeLNDConfig, getLNDConfigJson } = require("@business/common")
const { getConfig, initConfig } = require("@business/common/getConfig.js")
const linkEvent = require("@business/utils/linkEvent")
const Logger = require("@business/utils/log4js.js")
const {
  nip19,
  getPublicKey,
  generatePrivateKey,
} = require("nostr-tools")
const settings = require("../../setting.json")

const logger = new Logger("init")

async function initOwner() {
  try {
    const { ELECTRON_RUN, LINK_OWNER: owner } = getConfig()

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
    }
    if (ELECTRON_RUN === "false" || !ELECTRON_RUN) {
      console.log("coming-----")
      data.settings = settings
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
