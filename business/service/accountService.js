const { getLNDConfigJson } = require("@business/common")
const {
  insertLnlinkUser,
  getLNDOwner,
  getFlashRegister,
} = require("@business/service/dbService.js")
const { getFlashAccountRegiter } = require("@business/utils/lnlink.js")
const Logger = require("@business/utils/log4js.js")
const { ACCOUNT_TYPE, FLASH_REGISTER_PERMISSIONS } = require("@constants/index.js")
const { nip19 } = require("nostr-tools")

const logger = new Logger("init")

const UNLIMITED_AMOUNT = 9223372036854775807n

async function initAccount() {
  try {
    const user = getLNDConfigJson()
    const name = "owner"
    const {
      owner,
      relayUri,
      nodeAddr,
    } = user
    const lndOwner = await getLNDOwner()
    if (!lndOwner) {
      const ownerRef = await insertLnlinkUser({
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

      if (ownerRef) {
        logger.info(`initAccount owner to DB owner ${owner} init success.`)
      }
    }
    const flashResiter = getFlashAccountRegiter()
    const isFlashRegisterExist = await getFlashRegister()
    if (!isFlashRegisterExist) {
    // init flash register
      const flashRet = await insertLnlinkUser({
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
      if (flashRet) {
        logger.info(`initAccount flash_register to DB flash_register ${flashResiter.pk} init success.`)
      }
    }
  }
  catch (e) {
    logger.error(`initAccount error: ${e.message}`)
  }
}

module.exports = {
  initAccount,
}
