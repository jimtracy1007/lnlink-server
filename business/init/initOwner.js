const { writeLNDConfig, getLNDConfigJson } = require("@business/common")
const { getConfig } = require("@business/common/getConfig.js")
const { insertLnlinkUser } = require("@business/service/dbService.js")
const { ACCOUNT_TYPE, FLASH_REGISTER_PERMISSIONS } = require("@constants/index.js")
const { nip19, getPublicKey, generatePrivateKey } = require("nostr-tools")
const { getFlashAccountRegiter } = require("../utils/lnlink.js")
const Logger = require("../utils/log4js.js")

const logger = new Logger("init")

const UNLIMITED_AMOUNT = 9223372036854775807n

const config = getConfig()
const { LINK_NOSTR_RELAY_URI } = config

async function initAccount(user) {
  const name = "owner"
  const { owner, relayUri, nodeAddr } = user
  const ret = await insertLnlinkUser({
    name,
    pubkey: nip19.decode(owner).data,
    sk: null,
    node_pubkey: nip19.decode(nodeAddr).data,
    relay: relayUri,
    asset_id: null,
    account_type: ACCOUNT_TYPE.OWNER,
    social_id: null,
    auth_limit: Number(UNLIMITED_AMOUNT),
    permissions: JSON.stringify([]),
    expire_time: Number(UNLIMITED_AMOUNT),
    parent_pubkey: null,
  })
  if (ret) {
    logger.info(`initAccount to DB owner ${owner} init success.`)
  }
  const flashResiter = getFlashAccountRegiter()
  // init flash register
  await insertLnlinkUser({
    name: "flash_register",
    pubkey: flashResiter.pk,
    sk: flashResiter.sk,
    node_pubkey: nip19.decode(user.nodeAddr).data,
    relay: user.relayUri,
    asset_id: null,
    account_type: ACCOUNT_TYPE.FLASH_REGISTER,
    social_id: null,
    auth_limit: 0,
    permissions: JSON.stringify(FLASH_REGISTER_PERMISSIONS),
    expire_time: Number(UNLIMITED_AMOUNT),
    parent_pubkey: null,
  })
  return ret
}

async function initOwner() {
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
    await initAccount(data)
    const ret = getLNDConfigJson()
    return ret
  }
  catch (e) {
    console.error(e)
  }
}
module.exports = initOwner
