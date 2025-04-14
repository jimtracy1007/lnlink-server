const { writeLNDConfig, getLNDConfigJson } = require("@business/common")
const { getConfig } = require("@business/common/getConfig.js")
const { nip19, getPublicKey, generatePrivateKey } = require("nostr-tools")

const config = getConfig()
const { LINK_NOSTR_RELAY_URI } = config

async function initOwnerNostrAddr() {
  try {
    const owner = config.LINK_OWNER
    const lndConfig = getLNDConfigJson()
    if (lndConfig?.owner) {
      console.log("initOwnerNostrAddr owner is already set,skip")
      return lndConfig
    }
    if (!owner) {
      console.log("initOwnerNostrAddr owner is null,skip")
      return
    }
    if (!/^npub[a-z0-9]{59,}$/.test(owner)) {
      console.log("initOwnerNostrAddr owner format error,skip")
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
    const ret = getLNDConfigJson()
    return ret
  }
  catch (e) {
    console.error(e)
  }
}
module.exports = initOwnerNostrAddr
