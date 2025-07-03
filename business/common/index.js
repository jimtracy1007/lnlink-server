const { Buffer } = require("node:buffer")
const fs = require("node:fs")

const { WALLET_STATE_CODE, WALLET_STATE } = require("@constants/index.js")

const {
  nip04,
  getPublicKey,
  generatePrivateKey,
} = require("nostr-tools")

const LndInstance = require("../service/rpc/lnd/instance.js")
const TaprootAssetsInstance = require("../service/rpc/taprootAssets/instance.js")
const getWalletInstance = require("../service/rpc/walletUnlocker/instance.js")
const {
  getConfigFilePath,
  decyptWrapperSK,
  isHex,
  encryptWrapperSK,
  getCacheMacaroon,
  satsToTaprootAssetByRate,
} = require("../utils/index")
const linkCache = require("../utils/linkCache.js")
const { getConfig } = require("./getConfig.js")

function getLNDConfigJson() {
  const { lndConfigFilePath } = getConfigFilePath()
  if (!fs.existsSync(lndConfigFilePath)) {
    return {}
  }
  if (linkCache.get("lndConfig")) {
    return linkCache.get("lndConfig")
  }

  const retObj = JSON.parse(fs.readFileSync(lndConfigFilePath, "utf-8"))
  if (retObj) {
    if (retObj.wrappersk) {
      retObj.wrappersk = decyptWrapperSK(retObj.wrappersk)
    }
    linkCache.set("lndConfig", retObj)
  }
  return retObj
}

function writeLNDConfig(lndConfig) {
  let combinLndConfig = { ...lndConfig }
  const { lndConfigFilePath } = getConfigFilePath()
  if (fs.existsSync(lndConfigFilePath)) {
    const oldConfig = getLNDConfigJson()
    combinLndConfig = {
      ...oldConfig,
      ...combinLndConfig,
    }
  }
  const { wrappersk } = combinLndConfig
  if (wrappersk) {
    if (isHex(wrappersk)) {
      linkCache.set("lndConfig", combinLndConfig)
      combinLndConfig.wrappersk = encryptWrapperSK(wrappersk)
    }
    else {
      combinLndConfig.wrappersk = wrappersk
      linkCache.set("lndConfig", {
        ...combinLndConfig,
        wrappersk: decyptWrapperSK(wrappersk),
      })
    }
  }
  fs.writeFileSync(lndConfigFilePath, JSON.stringify(combinLndConfig, null, 2))
}
function getWalletService() {
  const walletInstance = getWalletInstance()
  if (!walletInstance) {
    throw new Error("Wallet is not initialized yet.")
  }
  const walletUnlockerService = walletInstance.getWalletUnlockerService()
  const walletStateService = walletInstance.getStateService()
  return { walletUnlockerService, walletStateService }
}
async function getWalletState(isFromCache = true) {
  if (!isFromCache) {
    const { walletStateService } = getWalletService()
    const walletState = await walletStateService.getState()
    linkCache.set("walletState", walletState.state)
    return walletState?.state || 0
  }
  return linkCache.get("walletState") ?? -1
}
function getLightningService() {
  return LndInstance.getLightningService()
}

function getTprService() {
  return TaprootAssetsInstance.getTaprootAssetService()
}
function getUniverseService() {
  return TaprootAssetsInstance.getUniverseService()
}
function getTapchannelService() {
  return TaprootAssetsInstance.getTapchannelService()
}
function getPriceOracleService() {
  return TaprootAssetsInstance.getPriceOracleService()
}
async function checkWalletState(expectState = WALLET_STATE_CODE.SERVER_ACTIVE) {
  const state = await getWalletState(true)

  if (Array.isArray(expectState)) {
    if (expectState.includes(state)) {
      return true
    }
    else {
      throw new Error(`Only ${expectState.map(item => WALLET_STATE[item].label).join(",")} can perform this operation, current state: ${WALLET_STATE[state].label}`)
    }
  }
  else {
    if (state !== expectState) {
      throw new Error(`Only ${WALLET_STATE[expectState].label} can perform this operation, current state: ${WALLET_STATE[state].label}`)
    }
  }
  return true
}
async function checkTprEnabled() {
  const { taprootMacaroonPath }
    = getConfigFilePath()
  const state = await getWalletState(true)
  const { taprootMacaroon } = getCacheMacaroon()
  if (
    !taprootMacaroon
    || !fs.existsSync(taprootMacaroonPath)
    || state !== WALLET_STATE_CODE.SERVER_ACTIVE
  ) {
    return false
  }
  return true
}

async function decryptNostrString(enctryptStr) {
  const lndConfig = getLNDConfigJson()
  const sk = lndConfig.wrappersk
  const from = getPublicKey(getPublicKey(sk))
  const decodeStr = await nip04.decrypt(sk, from, enctryptStr)
  return `${decodeStr}`
}
async function isConnectPeer({ node_pubkey }) {
  const { LINK_NOSTR_NODE_NPUBKEY } = getConfig()
  const NODE_PUBKEY = node_pubkey || LINK_NOSTR_NODE_NPUBKEY
  const lightningService = getLightningService()
  const retListpeers = await lightningService.listPeers({})
  return (
    retListpeers?.peers?.findIndex(peer => peer.pub_key === NODE_PUBKEY) > -1
  )
}
async function getPayFeeLimit({ invoice, fixedLimit = 100 }) {
  const lightningService = getLightningService()
  const decodeInvoice = await lightningService.decodePayReq({
    pay_req: invoice,
  })
  const invoiceAmount = decodeInvoice.num_satoshis
  const computedFee = Number.parseInt(invoiceAmount * 0.01)
  if (computedFee < fixedLimit) {
    return fixedLimit
  }
  return computedFee
}
function combineResult({
  result_type,
  result = {},
  error,
}) {
  const ret = {
    result_type,
  }
  if (error) {
    ret.error = error
  }
  else {
    ret.result = result
  }
  return ret
}

function withChecks(fn) {
  return async (...args) => {
    const checkTprEnabledRet = await checkTprEnabled()
    const checkStateRet = await checkWalletState(WALLET_STATE_CODE.SERVER_ACTIVE)
    if (checkTprEnabledRet && checkStateRet) {
      return await fn(...args)
    }
    else {
      if (!checkTprEnabledRet) {
        throw new Error("TaprootAssets not enabled")
      }
      if (!checkStateRet) {
        throw new Error("Wallet state is not active")
      }
    }
  }
}

const queryRateTick = withChecks(async (args) => {
  const priceOracleService = getPriceOracleService()
  const {
    transaction_type, // 0 buy 1 sell
    subject_asset_id,
    subject_asset_mount,
    payment_asset_id = "0000000000000000000000000000000000000000000000000000000000000000",
  } = args
  const request = {
    transaction_type,
    subject_asset: {
      asset_id: Buffer.from(subject_asset_id, "hex"),
    },
    subject_asset_max_amount: subject_asset_mount,
    payment_asset: {
      asset_id: Buffer.from(payment_asset_id, "hex"),
    },
  }
  const retQueryRateTick = await priceOracleService.queryRateTick(request)
  return retQueryRateTick
})

async function getAssetAmt(assetId, satsAmt) {
  try {
    const rateRet = await queryRateTick({
      transaction_type: 1,
      subject_asset_id: assetId,
      subject_asset_mount: 1,
    })
    const feeRate = rateRet?.ok?.asset_rates?.subjectAssetRate
    const estimateAssetAmount = satsToTaprootAssetByRate(satsAmt, feeRate)
    return estimateAssetAmount
  }
  catch (e) {
    console.error("getAssetAmt error:", e.message)
  }
}
async function isLndRPCActive() {
  const state = await getWalletState(false)
  const { adminMacaroon } = getCacheMacaroon()
  return (state === WALLET_STATE_CODE.RPC_ACTIVE || state === WALLET_STATE_CODE.SERVER_ACTIVE) && adminMacaroon
}
async function isLndInitialized() {
  const state = await getWalletState(true)
  const { adminMacaroon } = getCacheMacaroon()
  if (state !== WALLET_STATE_CODE.SERVER_ACTIVE) {
    throw new Error("LND is not server-active yet.")
  }
  if (!adminMacaroon) {
    throw new Error("LND is locked, please unlock first.")
  }
  return state === WALLET_STATE_CODE.SERVER_ACTIVE && adminMacaroon
}
async function isTapdInitialized() {
  const state = await getWalletState(false)
  const { taprootMacaroon } = getCacheMacaroon()
  if (state !== WALLET_STATE_CODE.SERVER_ACTIVE) {
    throw new Error("LND is not server-active yet.")
  }

  if (!taprootMacaroon) {
    throw new Error("TaprootAssets not enabled")
  }
  return state === WALLET_STATE_CODE.SERVER_ACTIVE && taprootMacaroon
}
function isExistLitd() {
  const { certFilePath } = getConfigFilePath()

  return fs.existsSync(certFilePath)
}
async function getOpenedChannelList() {
  const lightningService = getLightningService()
  const channelListRet = await lightningService.listChannels({})
  const list = channelListRet?.channels?.map((channel) => {
    let tempCustomChannelData = ""
    if (channel.custom_channel_data) {
      tempCustomChannelData = JSON.parse(
        Buffer.from(channel.custom_channel_data, "hex").toString("utf-8"),
      )
    }
    const obj = {
      channel_id: channel.chan_id,
      remote_pubkey: channel.remote_pubkey,
      channel_point: channel.channel_point,
      capacity: channel.capacity,
      local_balance: channel.local_balance,
      remote_balance: channel.remote_balance,
      active: channel.active,
      local_chan_reserve_sat: channel.local_chan_reserve_sat,
      remote_chan_reserve_sat: channel.remote_chan_reserve_sat,
      commit_fee: channel.commit_fee,
      commitment_type: channel.commitment_type,
      custom_channel_data: tempCustomChannelData,
      zero_conf: channel.zero_conf,
      zero_conf_confirmed_scid: channel.zero_conf_confirmed_scid,
    }
    if (obj.zero_conf) {
      obj.channel_id = channel.zero_conf_confirmed_scid
    }
    return obj
  })
  const channelList = list
  return channelList
}
function getReadOnlyAccountSk() {
  const cacheReadOnlyAccountSk = linkCache.get("readOnlyAccountSk")
  if (cacheReadOnlyAccountSk) {
    return cacheReadOnlyAccountSk
  }
  const readOnlyAccountSk = generatePrivateKey()
  linkCache.set("readOnlyAccountSk", readOnlyAccountSk)
  return readOnlyAccountSk
}
function checkObjectArgs(obj, requiredKeys = []) {
  for (const key of requiredKeys) {
    if (obj[key] === undefined) {
      throw new Error(`${key} is required`)
    }
  }
  return true
}
module.exports = {
  writeLNDConfig,
  getLNDConfigJson,
  getWalletService,
  getWalletState,
  getLightningService,
  getTprService,
  checkWalletState,
  checkTprEnabled,
  decryptNostrString,
  getUniverseService,
  getTapchannelService,
  getPriceOracleService,
  isConnectPeer,
  getPayFeeLimit,
  combineResult,
  withChecks,
  getAssetAmt,
  isLndInitialized,
  isLndRPCActive,
  isTapdInitialized,
  getOpenedChannelList,
  isExistLitd,
  getReadOnlyAccountSk,
  checkObjectArgs,
}
