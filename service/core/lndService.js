const { Buffer } = require("node:buffer")
const fs = require("node:fs")
const path = require("node:path")
const {
  nip19,
  nip04,
  generatePrivateKey,
  getPublicKey,
} = require("nostr-tools")
const {
  WALLET_STATE_CODE,
  NWC_ACCOUNT_TYPE,
  FLASH_REGISTER_PERMISSIONS,
} = require("../../constants/index.js")
const packageJSON = require("../../package.json")
const {
  getConfigFilePath,
  sleep,
  getCacheMacaroon,
  storeEnctryptAdminMacaroon,
  filterParams,
  setCacheMacaroon,
  storeEnctryptLoopMacaroon,
  decyptWrapperSK,
  storeEnctryptTaprMacaroon,
} = require("../../utils/index.js")
const { getFlashAccountRegiter } = require("../../utils/lnlink.js")
const wrapperCache = require("../../utils/nodeCache.js")
const {
  execSendMessageAndReturn,
  relays,
} = require("../../utils/nostrPool.js")
const wrapperEvent = require("../../utils/wrapperEvent.js")
const {
  getWalletService,
  getWalletState,
  getLightningService,
  writeLNDConfig,
  getLNDConfigJson,
  checkWalletState,
  decryptNostrString,
  checkTprEnabled,
  getTprService,
  getUniverseService,
} = require("../common/index.js")
const {
  insertNWC,
  getPendingChannel,
  insertLnlinkUser,
} = require("../db/lndSqliteService.js")
const getSwapClientInstance = require("../loop/instance.js")

const { getTransactions } = require("./lndDbService.js")
const {
  listAssets: listTprAssets,
  listTprBalances,
} = require("./tprService.js")

const exec = require("node:child_process").exec
const Logger = require("../../log4js.js")

const logger = new Logger("default")

function getLoopService() {
  const swapClientInstance = getSwapClientInstance()
  const swapClientService = swapClientInstance.getSwapClientService()
  return swapClientService
}

async function getNSTClosedChannelList() {
  const lightningService = getLightningService()
  const channelClosedListRet = await lightningService.closedChannels({})
  const list = channelClosedListRet?.channels?.map((channel) => {
    const obj = {
      channelId: channel.chan_id,
      closeTx: channel.closing_tx_hash,
      remotePubkey: channel.remote_pubkey,
      channelPoint: channel.channel_point,
      capacity: channel.capacity,
      close_type: channel.close_type,
      settledBalance: channel.settled_balance,
      open_initiator: channel.open_initiator,
      close_initiator: channel.close_initiator,
    }

    return obj
  })
  const channelList = list
  return channelList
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

function covertChannel({ channel }) {
  let tempCustomChannelData = ""
  if (channel.custom_channel_data) {
    tempCustomChannelData = JSON.parse(
      Buffer.from(channel.custom_channel_data, "hex").toString("utf-8"),
    )
  }
  return {
    channel: {
      ...channel,
      custom_channel_data: tempCustomChannelData,
    },
  }
}
async function getNSTChannelList() {
  const walletState = await getWalletService().walletStateService.getState()
  const { isMacaroonDecrypted } = getCacheMacaroon()
  const nodeState = walletState?.state
  if (nodeState !== 4 || !isMacaroonDecrypted) {
    return {
      open_channel_list: [],
      pending_channel_list: [],
      closed_channel_list: [],
    }
  }
  const lightningService = getLightningService()
  const rets = await Promise.allSettled([
    getOpenedChannelList(),
    lightningService.pendingChannels({}),
    getNSTClosedChannelList(),
  ])
  const errors = rets
    ?.filter(p => p.status === "rejected")
    ?.map(p => p.reason)
  if (errors && errors.length > 0) {
    logger.error(`getNSTChannelList ~ errors:${JSON.stringify(errors)}`)
  }
  const channelList = rets[0].value
  const channelPendingListRet = rets[1].value
  const closedChannelList = rets[2].value

  const {
    pending_open_channels,
    pending_closing_channels,
    waiting_close_channels,
    pending_force_closing_channels,
  } = channelPendingListRet
  // console.log("🚀 ~ getNSTChannelList ~ waiting_close_channels : ", waiting_close_channels)

  const mapPendingOpenChannels = pending_open_channels?.map(covertChannel)
  const mapPendingClosingChannels
    = pending_closing_channels?.map(covertChannel)
  const mapWaitingCloseChannels = waiting_close_channels?.map(covertChannel)
  const mapPendingForceClosingChannels
    = pending_force_closing_channels?.map(covertChannel)
  const channelPendingList = {
    pending_open_channels: mapPendingOpenChannels,
    pending_closing_channels: mapPendingClosingChannels,
    waiting_close_channels: mapWaitingCloseChannels,
    pending_force_closing_channels: mapPendingForceClosingChannels,
  }

  return {
    open_channel_list: channelList,
    pending_channel_list: channelPendingList,
    closed_channel_list: closedChannelList,
  }
}

function getReadOnlyAccountSk() {
  const cacheReadOnlyAccountSk = wrapperCache.get("readOnlyAccountSk")
  if (cacheReadOnlyAccountSk) {
    return cacheReadOnlyAccount
  }
  const readOnlyAccountSk = generatePrivateKey()
  wrapperCache.set("readOnlyAccount", readOnlyAccountSk)
  return readOnlyAccountSk
}

async function getNSTNodeInfo() {
  const lndconfig = getLNDConfigJson()
  const combineInfo = await combineNodeInfoAsync()
  const version = packageJSON.version
  const taprootAssetsEnabled = await checkTprEnabled().catch(e => false)
  const taproot_asset_list = taprootAssetsEnabled
    ? await listTprAssets().catch(e => [])
    : []
  const data = {
    pubkey: combineInfo?.identity_pubkey || lndconfig?.pubkey,
    block_height: combineInfo?.block_height || 0,
    synced_to_chain: combineInfo?.synced_to_chain || false,
    name: lndconfig?.username,
    status: { state: combineInfo?.state },
    owner: lndconfig?.owner,
    node_addr: lndconfig.nodeAddr,
    balance: combineInfo?.balance,
    channel_list: combineInfo?.channelList,
    version,
    uri: combineInfo?.uris?.[0],
    peers: combineInfo?.peers,
    node_type: lndconfig.nodeType,
    mining_rate: lndconfig.miningRate,
    taproot_assets_enabled: taprootAssetsEnabled,
    taproot_asset_list,
    read_only_account_sk: getReadOnlyAccountSk(),
  }
  return data
}

async function getNSTPendingChannelList() {
  const lightningService = getLightningService()
  const channelPendingListRet = await lightningService.pendingChannels({})
  return channelPendingListRet
}

async function isConnectPeer({ node_pubkey }) {
  const NODE_PUBKEY = node_pubkey || process.env.NOSTR_NODE_NPUBKEY
  const lightningService = getLightningService()
  const retListpeers = await lightningService.listPeers({})
  return (
    retListpeers?.peers?.findIndex(peer => peer.pub_key === NODE_PUBKEY) > -1
  )
}

async function send(args) {
  const { invoice, withinfo, outgoing_chan_id = "" } = args
  // console.log("sendinvoice:", invoice);
  const lightningService = getLightningService()
  const paymentRequest = {
    payment_request: invoice,
    allow_self_payment: true,
    fee_limit: {
      fixed: 1000,
    },
  }
  if (outgoing_chan_id) {
    paymentRequest.outgoing_chan_id = Number(outgoing_chan_id) // deprecated
    paymentRequest.outgoing_chan_ids = [Number(outgoing_chan_id)]
  }
  const ret = await lightningService.sendPaymentSync(paymentRequest)
  if (withinfo) {
    const nodeinfo = await getNSTNodeInfo()
    ret.nodeInfo = nodeinfo
  }
  return ret
}
async function receive(args) {
  const { memo, value, event_id } = args

  const lightningService = getLightningService()
  const invoice = await lightningService.addInvoice({ memo, value })
  return invoice
}

async function nstOpenChannel(args) {
  const {
    node_pubkey,
    host,
    amount,
    sat_per_vbyte,
    fund_max,
    zero_conf_enable = true,
    withinfo,
    push_sat,
  } = args
  const lightningService = getLightningService()
  const NODE_PUBKEY = node_pubkey || process.env.NOSTR_NODE_NPUBKEY
  // const HOST = host ? host : process.env.NOSTR_NODE_HOST
  const hadConnect = await isConnectPeer({ node_pubkey: NODE_PUBKEY })
  console.log("🚀 ~ nstOpenChannel ~ hadConnect:", hadConnect)
  let ret
  if (!hadConnect) {
    ret = {
      isConnected: false,
    }
  }
  else {
    const request = {
      node_pubkey: NODE_PUBKEY,
      local_funding_amount: amount,
      min_confs: 1,
    }
    if (zero_conf_enable) {
      request.target_conf = 0
      request.zero_conf = true
      request.commitment_type = 3
      request.push_sat = 100000
    }
    if (sat_per_vbyte) {
      request.sat_per_vbyte = sat_per_vbyte
    }
    if (fund_max) {
      request.fund_max = fund_max
      request.local_funding_amount = "0"
    }
    if (push_sat) {
      request.push_sat = push_sat
    }
    console.log("request--->", request)
    ret = await lightningService.openChannelSync(request)
    ret.isConnected = true
    logger.info("openChannelSync ret--->", request, ret)
  }

  if (withinfo) {
    const nodeinfo = await getNSTNodeInfo()
    ret.nodeInfo = nodeinfo
  }
  return ret
}

async function getNSTNodeConfig() {
  const lndconfigJson = getLNDConfigJson()
  if (lndconfigJson) {
    return {
      username: lndconfigJson.username,
      owner: lndconfigJson.owner,
      nodeAddr: lndconfigJson.nodeAddr,
    }
  }
}

async function combineNodeInfoAsync() {
  let retInfo = {}
  try {
    const walletService = getWalletService()
    const walletState = await walletService.walletStateService.getState()
    const { isMacaroonDecrypted } = getCacheMacaroon()
    let state = walletState?.state
    logger.info(`combineNodeInfoAsync ~ state:${state}`)
    if (state > WALLET_STATE_CODE.UNLOCKED) {
      if (!isMacaroonDecrypted) {
        state = WALLET_STATE_CODE.LOCKED
      }
    }

    if (
      state > WALLET_STATE_CODE.UNLOCKED
      && isMacaroonDecrypted
      && state !== WALLET_STATE_CODE.WAITING_TO_START
    ) {
      const lightningService = getLightningService()
      if (!wrapperCache.get("nodeInfo")) {
        const ret = await Promise.allSettled([
          lightningService.getInfo(),
          lightningService.walletBalance(),
          lightningService.listPeers({}),
        ])
        retInfo = ret[0].value
        wrapperCache.set("nodeInfo", ret[0].value)
        const balance = ret[1].value
        const retListpeers = ret[2].value
        logger.info(
          `🚀 ~ Listpeers:${retListpeers?.peers?.map(item => item.pub_key)}`,
        )
        const errors = ret
          ?.filter(p => p.status === "rejected")
          ?.map(p => p.reason)
        if (errors && errors.length > 0) {
          logger.error(
            `combineNodeInfoAsync ~ errors:${JSON.stringify(errors)}`,
          )
        }
        retInfo = {
          ...retInfo,
          balance,
          peers: retListpeers?.peers || [],
        }
      }
      else {
        const ret = await Promise.allSettled([
          lightningService.walletBalance(),
          lightningService.listPeers({}),
        ])
        retInfo = wrapperCache.get("nodeInfo")
        const balance = ret[0].value
        const retListpeers = ret[1].value
        logger.info(
          `🚀 ~ Listpeers:${retListpeers?.peers?.map(item => item.pub_key)}`,
        )
        const errors = ret
          ?.filter(p => p.status === "rejected")
          ?.map(p => p.reason)
        if (errors && errors.length > 0) {
          logger.error(
            `combineNodeInfoAsync ~ errors:${JSON.stringify(errors)}`,
          )
        }

        retInfo = {
          ...retInfo,
          balance,
          peers: retListpeers?.peers || [],
        }
      }
    }
    if (
      state === WALLET_STATE_CODE.SERVER_ACTIVE
      && isMacaroonDecrypted
      && state !== WALLET_STATE_CODE.WAITING_TO_START
    ) {
      const channelList = await getNSTChannelList()
      retInfo = { ...retInfo, channelList }
    }
    retInfo = {
      ...retInfo,
      state,
    }
    return retInfo
  }
  catch (e) {
    logger.info(`❌combineNodeInfo err--->${e.message}`)
  }
}

async function getNodeInfo() {
  const lightningService = getLightningService()
  const nodeInfo = await lightningService.getInfo()
  wrapperCache.set("nodeInfo", nodeInfo)
  return nodeInfo
}
async function getCacheNodeInfo(refresh = true) {
  try {
    const cacheInfo = wrapperCache.get("nodeInfo")
    if (cacheInfo?.identity_pubkey) {
      if (refresh) {
        getNodeInfo()
      }
      return cacheInfo
    }
    const retInfo = await getNodeInfo()
    return retInfo
  }
  catch (e) {
    logger.info(`❌getCacheInfo err--->${e.message}`)
  }
}

async function callRegiste() {
  const { adminMacaroon } = getCacheMacaroon()
  if (!adminMacaroon) {
    throw new Error("Macaroon is not init.")
  }
  const walletState = await getWalletState()
  if (
    walletState < WALLET_STATE_CODE.RPC_ACTIVE
    || walletState === WALLET_STATE_CODE.WAITING_TO_START
  ) {
    throw new Error("Wallet not ready or locked")
  }

  const user = getLNDConfigJson()
  const lightningService = getLightningService()
  const refInfo = await getCacheNodeInfo()
  const nodepubkey = refInfo?.identity_pubkey
  if (!nodepubkey) {
    throw new Error("nodepubkey is null")
  }
  const sk = user.wrappersk
  const owner = user.owner
  const wrapper = user.nodeAddr
  const name = user.username
  const msgStr = `${nodepubkey}_${wrapper}_${owner}_${name}`

  const signatureRet = await lightningService.signMessage({
    msg: Buffer.from(msgStr),
  })
  const signature = signatureRet?.signature

  const sendTo = nip19.decode(user.officialAddr).data
  const message = `register micro pubkey ${nodepubkey} owner ${owner} name ${name} signature ${signature} npub ${wrapper}`

  const registerRet = await execSendMessageAndReturn({
    message,
    sendToNostrAddress: sendTo,
    robotPrivatekey: sk,
    kind: 4,
    from: nip19.decode(wrapper).data,
  }).catch((e) => {
    logger.info(`❌resite err,${e.message}`)
  })
  const flashResiter = getFlashAccountRegiter()
  const insertFlashRegister = await insertLnlinkUser({
    name: "flash_register",
    pubkey: flashResiter.pk,
    sk: flashResiter.sk,
    node_pubkey: nip19.decode(user.nodeAddr).data,
    relay: user.relayUri,
    asset_id: null,
    account_type: NWC_ACCOUNT_TYPE.FLASH_REGISTER,
    social_id: null,
    auth_limit: 0,
    permissions: JSON.stringify(FLASH_REGISTER_PERMISSIONS),
    expire_time: Number.MAX_SAFE_INTEGER,
    parent_pubkey: null,
  })
  const insertOwner = await insertLnlinkUser({
    name,
    pubkey: nip19.decode(owner).data,
    sk: null,
    node_pubkey: nip19.decode(user.nodeAddr).data,
    relay: user.relayUri,
    asset_id: null,
    account_type: NWC_ACCOUNT_TYPE.OWNER,
    social_id: null,
    auth_limit: Number.MAX_SAFE_INTEGER,
    permissions: JSON.stringify([]),
    expire_time: Number.MAX_SAFE_INTEGER,
    parent_pubkey: null,
  })
  console.log(
    "🚀 ~ callRegiste ~ registerRet:",
    registerRet,
    insertFlashRegister,
    insertOwner,
  )
  if (registerRet?.code === 0) {
    if (!user.registe) {
      user.registe = true
      user.pubkey = nodepubkey
      writeLNDConfig(user)
      wrapperCache.set("hasRegistered", true)
    }
  }
  return registerRet
}

async function registerNode() {
  let callTimes = 0
  let registerRet = null
  while (true) {
    callTimes++
    if (callTimes > 10) {
      break
    }
    registerRet = await callRegiste().catch((e) => {
      logger.warn(`Register node err--->${e.message}`)
    })
    logger.info("🚀 ~ registerNode ~ registerRet:", registerRet)
    if (registerRet && registerRet?.code !== 500) {
      if (!wrapperCache.get("hasRegistered")) {
        logger.info(`register node success:${registerRet}`)
      }
      break
    }
    await sleep(5000)
  }
  if (!registerRet) {
    registerRet = {
      code: 500,
      message: "Wallet not ready or locked",
    }
  }
  return registerRet
}
async function bakeLoopMacaroon(args) {
  await checkWalletState(WALLET_STATE_CODE.RPC_ACTIVE)
  const { secret, origin_secret } = args
  if (!secret && !origin_secret) {
    throw new Error("secret is required.")
  }
  const password = origin_secret || await decryptNostrString(secret)

  const lightningService = getLightningService()

  const permissions = [
    { entity: "uri", action: "/looprpc.SwapClient/GetInfo" },
    { entity: "uri", action: "/looprpc.SwapClient/LoopOut" },
    { entity: "uri", action: "/looprpc.SwapClient/LoopIn" },
    { entity: "uri", action: "/looprpc.SwapClient/ListSwaps" },
    { entity: "uri", action: "/looprpc.SwapClient/SwapInfo" },
    { entity: "uri", action: "/looprpc.SwapClient/AbandonSwap" },
    { entity: "uri", action: "/looprpc.SwapClient/Monitor" },
    { entity: "uri", action: "/looprpc.SwapClient/LoopOutTerms" },
    { entity: "uri", action: "/looprpc.SwapClient/LoopOutQuote" },
    { entity: "uri", action: "/looprpc.SwapClient/GetLoopInTerms" },
    { entity: "uri", action: "/looprpc.SwapClient/GetLoopInQuote" },
  ]
  const bakeMacaroonRequest = {
    permissions,
    root_key_id: "18441921392371827000",
  }
  const bakeMacarnoonRet = await lightningService.bakeMacaroon(
    bakeMacaroonRequest,
  )
  if (bakeMacarnoonRet?.macaroon) {
    const bufferBakeMacaroon = Buffer.from(bakeMacarnoonRet?.macaroon, "hex")
    console.log(
      "🚀 ~ bufferBakeLoopMacaroon ~ bufferBakeLoopMacaroon:",
      bufferBakeMacaroon?.length,
    )
    storeEnctryptLoopMacaroon(bufferBakeMacaroon, password)
  }
}

async function wrapperInitWallet(args) {
  const { walletUnlockerService } = getWalletService()
  const { wallet_password, cipher_seed_mnemonic } = args
  if (!cipher_seed_mnemonic) {
    const genSeedRet = await walletUnlockerService.genSeed({})
    if (genSeedRet?.cipher_seed_mnemonic) {
      const seedMnemonic = genSeedRet?.cipher_seed_mnemonic
      wrapperCache.set("cipherSeedMnemonic", seedMnemonic)
    }
  }
  else {
    wrapperCache.set("cipherSeedMnemonic", cipher_seed_mnemonic)
  }
  const seed = wrapperCache.get("cipherSeedMnemonic")
  if (!seed) {
    throw new Error("Get seed error.")
  }
  const ret = await walletUnlockerService.initWallet({
    wallet_password: Buffer.from(wallet_password),
    cipher_seed_mnemonic: seed,
    stateless_init: process.env.DEBUG != "true",
  })
  logger.info(
    `Call initWallet RPC response ->macaroon length:${ret?.admin_macaroon?.length}`,
  )
  if (ret?.admin_macaroon) {
    storeEnctryptAdminMacaroon(ret?.admin_macaroon, wallet_password)
    // if (process.env.NETWORK === 'mainnet') {
    // wrapperEvent.emit('bakeLoopMacaroon', wallet_password)
    // wrapperEvent.emit("bakeTaprMacaroon", wallet_password);
    // }
  }
  return ret
}

async function nstGenseed(args) {
  const { walletUnlockerService } = getWalletService()
  const cacheSeed = wrapperCache.get("cipherSeedMnemonic")
  if (cacheSeed) {
    return { cipherSeedMnemonic: cacheSeed }
  }
  const genSeedRet = await walletUnlockerService.genSeed({})
  if (genSeedRet?.cipher_seed_mnemonic) {
    const cipher_seed_mnemonic = genSeedRet?.cipher_seed_mnemonic
    wrapperCache.set("cipherSeedMnemonic", cipher_seed_mnemonic)
    return { cipherSeedMnemonic: cipher_seed_mnemonic }
  }
  throw new Error("Get seed error.")
}
async function nstInitWallet(args) {
  const { password, withinfo, cipher_seed_mnemonic, origin_password } = args
  if (!password && !origin_password) {
    throw new Error("Password is null.")
  }
  let passwordToStr = ""
  let seed

  const lndConfig = getLNDConfigJson()
  if (password) {
    const decodeWalletPassword = await decryptNostrString(password)
    passwordToStr = decodeWalletPassword.toString()
  }
  if (origin_password) {
    passwordToStr = `${origin_password}`
  }
  if (cipher_seed_mnemonic) {
    seed = JSON.parse(await decryptNostrString(cipher_seed_mnemonic))
  }

  if (passwordToStr && passwordToStr.length < 8) {
    throw new Error("Password length must be at least 8 characters.")
  }
  const { isInitOwner, isMacaroonDecrypted } = getCacheMacaroon()
  if (!isInitOwner) {
    throw new Error("Please call initOwner first.")
  }
  if (isMacaroonDecrypted) {
    throw new Error("You have already initialized.")
  }
  await wrapperInitWallet({
    wallet_password: passwordToStr,
    cipher_seed_mnemonic: seed,
  })
  registerNode()
  lndConfig.hasInitWallet = true
  writeLNDConfig(lndConfig)
  const cipherSeedMnemonic = wrapperCache.get("cipherSeedMnemonic")
  const ret = {
    message: "Init wallet success.",
    cipherSeedMnemonic,
  }
  if (withinfo) {
    ret.nodeInfo = await getNSTNodeInfo()
  }
  return ret
}

async function nstSendCoins(args) {
  const { addr, amount, sat_per_vbyte, send_all, withinfo } = args
  console.log("🚀 ~ nstSendCoins ~ addr:", addr)
  const lightningService = getLightningService()

  const req = {
    addr,
  }
  if (amount) {
    req.amount = amount
  }
  if (sat_per_vbyte) {
    req.sat_per_vbyte = Number(sat_per_vbyte)
  }
  if (send_all) {
    req.send_all = send_all
  }
  // /console.log('sendcoins---->', req)
  const ret = await lightningService.sendCoins(req)
  if (withinfo) {
    const nodeinfo = await getNSTNodeInfo()
    ret.nodeInfo = nodeinfo
  }
  return ret
}

async function nstCloseChannel(args) {
  const lightningService = getLightningService()
  const { withinfo, ...params } = args

  const closeRequest = {
    ...params,
  }

  /* const { address } = await lightningService.newAddress({ type: 4 })

  const retEstimateFee = await lightningService.estimateFee({
    AddrToAmount: {
      [address]: 10000000
    },
    target_conf: 1
  });

  if (Number(closeRequest.sat_per_vbyte) < Number(retEstimateFee?.sat_per_vbyte)) {
    closeRequest.sat_per_vbyte = retEstimateFee?.sat_per_vbyte
  } */
  const closeRet = await lightningService.closeChannel(closeRequest)
  if (withinfo) {
    const nodeinfo = await getNSTNodeInfo()
    closeRet.nodeInfo = nodeinfo
  }
  return closeRet
}

async function nstConnectPeer(args) {
  const { pubkey, host, perm, timeout, withinfo } = args
  const NODE_PUBKEY = pubkey || process.env.NOSTR_NODE_NPUBKEY
  const HOST = host || process.env.NOSTR_NODE_HOST

  const lightningService = getLightningService()
  let ret = false
  const retryMax = 20
  const ifConnected = await isConnectPeer({ node_pubkey: NODE_PUBKEY })

  if (ifConnected) {
    ret = {
      isConnected: true,
    }
  }
  else {
    logger.info("start reconnect peer")
    await lightningService
      .connectPeer({
        addr: {
          pubkey: NODE_PUBKEY,
          host: HOST,
        },
        perm: perm || false,
        timeout: timeout || 30,
      })
      .catch((e) => {
        logger.info("❌connectPeer err--->", e.message)
      })
    // logger.info("res", res);
    let cur = 0
    while (true) {
      cur++
      if (cur > retryMax) {
        ret = {
          isConnected: false,
        }
        break
      }
      const isConnected = await isConnectPeer({ node_pubkey: NODE_PUBKEY })
      if (isConnected) {
        ret = {
          isConnected: true,
        }
        break
      }
      else {
        await sleep(1000)
        continue
      }
    }
  }

  if (withinfo) {
    const nodeinfo = await getNSTNodeInfo()
    ret.nodeInfo = nodeinfo
  }
  return ret
}

async function nstUnlock(args) {
  const { wallet_password, withinfo } = args

  const lndConfig = getLNDConfigJson()

  const sk = lndConfig.wrappersk
  const from = getPublicKey(getPublicKey(sk))

  const password = await nip04.decrypt(sk, from, wallet_password)
  const decodeWalletPassword = password
  const { walletUnlockerService } = getWalletService()
  const walletState = await getWalletService().walletStateService.getState()
  const state = walletState?.state
  if (
    state > WALLET_STATE_CODE.UNLOCKED
    && state < WALLET_STATE_CODE.WAITING_TO_START
  ) {
    setCacheMacaroon(decodeWalletPassword)
  }
  else {
    const retChangePassword = await walletUnlockerService.changePassword({
      current_password: Buffer.from(decodeWalletPassword),
      new_password: Buffer.from(decodeWalletPassword),
      stateless_init: process.env.DEBUG != "true",
    })

    if (retChangePassword?.admin_macaroon) {
      storeEnctryptAdminMacaroon(
        retChangePassword?.admin_macaroon,
        decodeWalletPassword,
      )
      // wrapperEvent.emit('bakeLoopMacaroon', decodeWalletPassword);
      wrapperEvent.emit("bakeTaprMacaroon", decodeWalletPassword)
    }
  }
  const ret = {
    msg: "Unlock success.",
  }
  if (withinfo) {
    const nodeinfo = await getNSTNodeInfo()
    ret.nodeInfo = nodeinfo
  }
  return ret
}

async function nstUnlockForce(args) {
  const { wallet_password, withinfo, recovery_window } = args
  const { walletUnlockerService } = getWalletService()
  const recovery_window_number = Number(recovery_window) || 2500

  const ret = await walletUnlockerService.unlockWallet({
    wallet_password: Buffer.from(wallet_password),
    recovery_window: recovery_window_number,
    stateless_init: process.env.DEBUG != "true",
  })
  logger.info("ret--->", ret)
  setCacheMacaroon(wallet_password)
  return {
    msg: "Unlock success.",
  }
}

async function nstBakeNode(args) {
  const { withinfo } = args
  const { channelBackupPath, lndNodeOriginPath, targetNodeBackupPath }
    = getConfigFilePath()
  const lightningService = getLightningService()
  const response = await lightningService.exportAllChannelBackups({})
  fs.writeFileSync(
    channelBackupPath,
    response.multi_chan_backup.multi_chan_backup,
  )
  await lightningService.stopDaemon({})
  const dir = path.dirname(lndNodeOriginPath)
  const base = path.basename(lndNodeOriginPath)
  const cmdStr = `cd ${dir} && tar -zcvf ${targetNodeBackupPath} ${base}`
  const promiseTar = new Promise((resolve, reject) => {
    exec(cmdStr, (err, stdout, stderr) => {
      if (err) {
        reject(err)
      }
      else {
        resolve("success.")
      }
    })
  })

  const bakeNodeFile = await promiseTar
  const ret = {
    channelBakeup: "success.",
    nodeBackup: bakeNodeFile,
  }
  if (withinfo) {
    await sleep(3000)

    const nodeinfo = await getNSTNodeInfo()
    ret.nodeInfo = nodeinfo
  }
  return ret
}

async function nstRestoreNode(args) {
  const { withinfo } = args
  const lightningService = getLightningService()
  // const { channelBackupPath } = getConfigFilePath();
  // const channelBackup = fs.readFileSync(channelBackupPath);

  // const hex = channelBackup.toString('hex')

  /* const response = await lightningService.restoreChannelBackups({
        multi_chan_backup: Buffer.from(hex, 'hex')
    });
    logger.info('response', response) */
  // stop node
  await lightningService.stopDaemon({}).catch((e) => {
    logger.info("❌stopDaemon err--->", e.message)
  })

  const { basePath, targetNodeBackupPath } = getConfigFilePath()

  const cmdStr = `tar -zxvf ${targetNodeBackupPath} -C ${basePath}`

  const promiseTar = new Promise((resolve, reject) => {
    exec(cmdStr, (err, stdout, stderr) => {
      if (err) {
        reject(err)
      }
      else {
        resolve("success.")
      }
    })
  })

  const tarRet = await promiseTar
  const ret = {
    // channelRestore: response,
    nodeRestore: tarRet,
  }
  if (withinfo) {
    const nodeinfo = await getNSTNodeInfo()
    ret.nodeInfo = nodeinfo
  }
  return ret
}

async function nstRestoreChannels(args) {
  const { withinfo } = args
  const lightningService = getLightningService()
  const { channelBackupPath } = getConfigFilePath()
  const channelBackup = fs.readFileSync(channelBackupPath)
  const hex = channelBackup.toString("hex")
  const response = await lightningService.restoreChannelBackups({
    multi_chan_backup: Buffer.from(hex, "hex"),
  })
  return {
    channelRestore: response,
  }
}

/* loop start */
async function nstGetLoopInfo() {
  const swapClientService = getLoopService()
  const loopInfo = await swapClientService.getInfo({})
  return loopInfo
}
async function nstGetLoopInQuote(args) {
  const { amt } = args
  const swapClientService = getLoopService()
  const retLoopInQuote = await swapClientService.getLoopInQuote({
    amt, // min 250000
  })
  return retLoopInQuote
}
async function nstGetLoopOutQuote(args) {
  const { amt } = args
  const swapClientService = getLoopService()
  const retLoopOutQuote = await swapClientService.loopOutQuote({
    amt, // min 250000
  })
  return retLoopOutQuote
}
async function nstLoopIn(args) {
  const { amt, max_swap_fee, max_miner_fee } = args
  const request = filterParams({ amt, max_swap_fee, max_miner_fee })
  const swapClientService = getLoopService()
  const loopInRet = await swapClientService.loopIn(request)
  return loopInRet
}

async function nstLoopOut(args) {
  const { amt, dest, max_swap_fee, max_prepay_amt } = args
  const request = filterParams({ amt, dest, max_swap_fee, max_prepay_amt })
  const swapClientService = getLoopService()
  const loopOutRet = await swapClientService.loopOut(request)
  return loopOutRet
}
async function nstSignMessage(args) {
  const { msg } = args
  const lightningService = getLightningService()
  const ret = await lightningService.signMessage({
    msg: Buffer.from(`${msg}`),
  })
  return ret
}
async function nstVerifyMessage(args) {
  const { msg, signature } = args
  const lightningService = getLightningService()
  const ret = await lightningService.verifyMessage({
    msg: Buffer.from(`${msg}`),
    signature,
  })
  return ret
}

async function nstGetTransactions(args) {
  const { network, type, page_index, page_size } = args
  return await getTransactions({ network, type, page_index, page_size })
}

module.exports = {
  getWalletState,
  send,
  receive,
  getNSTNodeInfo,
  getNSTChannelList,
  getOpenedChannelList,
  getNSTPendingChannelList,
  getNSTClosedChannelList,
  nstOpenChannel,
  getNSTNodeConfig,
  registerNode,
  wrapperInitWallet,
  nstInitWallet,
  nstGenseed,
  isConnectPeer,
  nstSendCoins,
  nstCloseChannel,
  nstConnectPeer,
  nstUnlock,
  nstUnlockForce,
  nstGetLoopInfo,
  nstBakeNode,
  nstRestoreNode,
  nstRestoreChannels,
  callRegiste,
  bakeLoopMacaroon,
  nstGetLoopInQuote,
  nstGetLoopOutQuote,
  nstLoopIn,
  nstLoopOut,
  nstSignMessage,
  nstVerifyMessage,
  getCacheNodeInfo,
  listTprAssets,
  getReadOnlyAccountSk,
  nstGetTransactions,
}
