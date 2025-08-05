const { Buffer } = require("node:buffer")
const { getConfig } = require("@business/common/getConfig.js")

const {
  WALLET_STATE_CODE,
  SATS_ID,
  INVOICE_STATUS,
} = require("@constants/index.js")
const Decimal = require("decimal.js")
const {
  getTprService,
  getTapchannelService,
  getLightningService,
  checkWalletState,
  decryptNostrString,
  getUniverseService,
  getPriceOracleService,
  isConnectPeer,
  getPayFeeLimit,
  withChecks,
} = require("../common/index.js")
const { storeEnctryptTaprMacaroon } = require("../utils/index.js")
const linkCache = require("../utils/linkCache.js")
const Logger = require("../utils/log4js.js")
const { insertTransaction, getLNDOwner } = require("./dbService.js")

const { LINK_UNIVERSE_HOST, LINK_NOSTR_NODE_NPUBKEY } = getConfig()
const logger = new Logger("tapd")
const syncUniverse = withChecks(async (args) => {
  const {
    universe_host = LINK_UNIVERSE_HOST,
    sync_mode = 1,
    sync_targets,
  } = args
  const universeService = getUniverseService()
  const retSyncUniverse = await universeService.syncUniverse({
    universe_host,
    sync_mode: Number(sync_mode),
    sync_targets,
  })
  return retSyncUniverse
})

async function bakeTaprootMacaroon(args) {
  const checkStateRet = await checkWalletState(WALLET_STATE_CODE.SERVER_ACTIVE)
  const { secret, origin_secret } = args
  let enabled = true
  if (!secret && !origin_secret) {
    throw new Error("secret is required.")
  }
  const password = origin_secret || (await decryptNostrString(secret))

  if (checkStateRet) {
    const lightningService = getLightningService()
    const permissions = [
      { entity: "uri", action: "/taprpc.TaprootAssets/GetInfo" },
      { entity: "uri", action: "/taprpc.TaprootAssets/ListBalances" },
      { entity: "uri", action: "/taprpc.TaprootAssets/NewAddr" },
      { entity: "uri", action: "/taprpc.TaprootAssets/DecodeAddr" },
      { entity: "uri", action: "/taprpc.TaprootAssets/SendAsset" },
      { entity: "uri", action: "/taprpc.TaprootAssets/ListAssets" },
      { entity: "uri", action: "/taprpc.TaprootAssets/FetchAssetMeta" },
      { entity: "uri", action: "/taprpc.TaprootAssets/QueryAddrs" },
      { entity: "uri", action: "/taprpc.TaprootAssets/AddrReceives" },
      { entity: "uri", action: "/taprpc.TaprootAssets/ListUtxos" },
      { entity: "uri", action: "/universerpc.Universe/SyncUniverse" },
      { entity: "uri", action: "/universerpc.Universe/QueryAssetStats" },
      { entity: "uri", action: "/universerpc.Universe/Info" },
      { entity: "uri", action: "/universerpc.Universe/MultiverseRoot" },
      { entity: "uri", action: "/universerpc.Universe/AssetRoots" },
      { entity: "uri", action: "/universerpc.Universe/QueryAssetRoots" },
      { entity: "uri", action: "/universerpc.Universe/DeleteAssetRoot" },
      { entity: "uri", action: "/universerpc.Universe/AssetLeafKeys" },
      { entity: "uri", action: "/universerpc.Universe/AssetLeaves" },
      { entity: "uri", action: "/universerpc.Universe/QueryProof" },
      { entity: "uri", action: "/universerpc.Universe/InsertProof" },
      { entity: "uri", action: "/universerpc.Universe/PushProof" },
      { entity: "uri", action: "/universerpc.Universe/ListFederationServers" },
      { entity: "uri", action: "/universerpc.Universe/AddFederationServer" },
      { entity: "uri", action: "/universerpc.Universe/DeleteFederationServer" },
      { entity: "uri", action: "/universerpc.Universe/UniverseStats" },
      { entity: "uri", action: "/universerpc.Universe/QueryAssetStats" },
      { entity: "uri", action: "/universerpc.Universe/QueryEvents" },
      {
        entity: "uri",
        action: "/tapchannelrpc.TaprootAssetChannels/FundChannel",
      },
      {
        entity: "uri",
        action: "/tapchannelrpc.TaprootAssetChannels/EncodeCustomRecords",
      },
      {
        entity: "uri",
        action: "/tapchannelrpc.TaprootAssetChannels/SendPayment",
      },
      {
        entity: "uri",
        action: "/tapchannelrpc.TaprootAssetChannels/AddInvoice",
      },
      {
        entity: "uri",
        action: "/tapchannelrpc.TaprootAssetChannels/DecodeAssetPayReq",
      },
      {
        entity: "uri",
        action: "/priceoraclerpc.PriceOracle/QueryRateTick",
      },
    ]
    const bakeMacaroonRequest = {
      permissions,
      root_key_id: "18441921392371827000",
      allow_external_permissions: true,
    }
    const bakeMacarnoonRet = await lightningService
      .bakeMacaroon(bakeMacaroonRequest)
      .catch((e) => {
        logger.error(`TapdService.bakeMacaroon error:${e.message}`)
        enabled = false
      })
    if (bakeMacarnoonRet?.macaroon) {
      const bufferBakeMacaroon = Buffer.from(bakeMacarnoonRet?.macaroon, "hex")

      logger.info(
        `TapdService bufferBakeMacaroon length:${bufferBakeMacaroon?.length}`,
      )
      storeEnctryptTaprMacaroon(bufferBakeMacaroon, `${password}`)
      if (bufferBakeMacaroon.length) {
        enabled = true
        linkCache.del("tempPassword")
      }
      return {
        enabled,
      }
    }
    else {
      enabled = false
    }
  }
  else {
    enabled = false
    linkCache.del("tempPassword")
  }
  return {
    enabled,
  }
}
const getAssetDecimal = withChecks(async (assetId) => {
  const universeService = getUniverseService()
  const cacheAssetDecimal = linkCache.get("assetDecimal") || {}
  if (assetId === SATS_ID) {
    return 0
  }
  if (cacheAssetDecimal[assetId]) {
    return cacheAssetDecimal[assetId]
  }
  const assetRoot = await universeService.queryAssetRoots({
    id: {
      asset_id: Buffer.from(assetId, "hex"),
    },
  })

  const groupKey = assetRoot?.issuance_root?.id?.group_key

  let retDecimal = 0
  if (groupKey) {
    const retLevels = await universeService.assetLeaves({
      group_key: Buffer.from(groupKey, "hex"),
      proof_type: 1,
    })

    retDecimal
      = retLevels?.leaves?.[0]?.asset?.decimal_display?.decimal_display
  }
  else {
    const retLevels = await universeService.assetLeaves({
      asset_id: Buffer.from(assetId, "hex"),
      proof_type: 1,
    })
    retDecimal
      = retLevels?.leaves?.[0]?.asset?.decimal_display?.decimal_display
  }
  cacheAssetDecimal[assetId] = retDecimal
  linkCache.set("cacheAssetDecimal", cacheAssetDecimal)

  return retDecimal
})

const newTprAddr = withChecks(async (args) => {
  const tprService = getTprService()
  const { asset_id, amt } = args

  const retNewAddr = await tprService.newAddr({
    asset_id: Buffer.from(asset_id, "hex"),
    amt,
  })

  return retNewAddr
})

const calculateBalanceFromUtxos = withChecks(async () => {
  try {
    const tprService = getTprService()

    let utxos
    try {
      const requestWithScriptType = {
        include_leased: true,
        script_key_type: {
          all_types: true,
        },
      }

      utxos = await tprService.listUtxos(requestWithScriptType)
    }
    catch (error) {
      logger.error(
        `TapdService.calculateBalanceFromUtxos error:${error.message}`,
      )
      const fallbackRequest = {
        include_leased: true,
      }

      utxos = await tprService.listUtxos(fallbackRequest)
    }

    const balanceMap = {}

    if (utxos && utxos.managed_utxos) {
      Object.entries(utxos.managed_utxos).forEach(([outpoint, utxo]) => {
        if (utxo.assets && Array.isArray(utxo.assets)) {
          utxo.assets.forEach((asset) => {
            const assetId = asset.asset_genesis?.asset_id
            const amount = new Decimal(asset.amount || 0)
            const scriptKeyType = asset.script_key_type || "UNKNOWN"
            const isSpent = asset.is_spent
            const isLeased = !!asset.lease_owner

            const isChannelRelated
              = scriptKeyType === "SCRIPT_KEY_CHANNEL"
                || scriptKeyType === "SCRIPT_KEY_CHANNEL_COMMITMENT"
                || scriptKeyType === "SCRIPT_KEY_CHANNEL_HTLC"
                || (scriptKeyType === "UNKNOWN" && asset.script_key_has_script_path)

            const isPendingState
              = isLeased
                && !isChannelRelated
                && (scriptKeyType === "UNKNOWN"
                  || scriptKeyType === "SCRIPT_KEY_PENDING")

            if (assetId) {
              if (!balanceMap[assetId]) {
                balanceMap[assetId] = {
                  totalBalance: new Decimal(0),
                  availableBalance: new Decimal(0),
                  channelBalance: new Decimal(0),
                  pendingBalance: new Decimal(0),
                  utxos: [],
                  scriptKeyTypes: new Set(),
                }
              }

              balanceMap[assetId].totalBalance
                = balanceMap[assetId].totalBalance.plus(amount)

              if (isChannelRelated) {
                balanceMap[assetId].channelBalance
                  = balanceMap[assetId].channelBalance.plus(amount)
              }
              else if (isPendingState) {
                balanceMap[assetId].pendingBalance
                  = balanceMap[assetId].pendingBalance.plus(amount)
              }
              else {
                balanceMap[assetId].availableBalance
                  = balanceMap[assetId].availableBalance.plus(amount)
              }

              balanceMap[assetId].utxos.push({
                outpoint,
                amount: amount.toString(),
                scriptKeyType,
                isSpent,
                isLeased,
                isChannelRelated,
                isPendingState,
                hasScriptPath: asset.script_key_has_script_path,
              })
              balanceMap[assetId].scriptKeyTypes.add(scriptKeyType)
            }
          })
        }
      })
    }

    return balanceMap
  }
  catch (error) {
    logger.error(
      `TapdService.calculateBalanceFromUtxos error:${error.message}`,
    )
    return {}
  }
})

const listTprBalances = withChecks(async (args) => {
  const tprService = getTprService()
  const { asset_id, include_channel_assets = true } = args

  const request
    = typeof asset_id === "boolean"
      ? {
          asset_id,

          script_key_type: include_channel_assets
            ? {
                all_types: true,
              }
            : undefined,
        }
      : {
          asset_id: Boolean(asset_id),
          asset_filter: Buffer.from(asset_id, "hex"),
          script_key_type: include_channel_assets
            ? {
                all_types: true,
              }
            : undefined,
        }

  const retListBalances = await tprService.listBalances(request)

  const apiBalances = retListBalances?.asset_balances || {}

  if (include_channel_assets) {
    try {
      const utxoBalances = await calculateBalanceFromUtxos()

      const combinedBalances = {}

      Object.entries(utxoBalances).forEach(([assetId, balanceInfo]) => {
        combinedBalances[assetId] = {
          asset_genesis: {
            asset_id: assetId,
          },
          balance: {
            available: balanceInfo.availableBalance.toString(),
            channel: balanceInfo.channelBalance.toString(),
            pending: balanceInfo.pendingBalance.toString(),
            total: balanceInfo.totalBalance.toString(),
          },
          dataSource: "utxo-calculated",
        }
      })

      Object.entries(apiBalances).forEach(([assetId, apiBalance]) => {
        if (combinedBalances[assetId]) {
          const apiBalanceValue = new Decimal(apiBalance.balance || 0)
          const utxoTotal = new Decimal(
            combinedBalances[assetId].balance.total,
          )

          if (apiBalanceValue.gt(utxoTotal)) {
            const newDeposit = apiBalanceValue.minus(utxoTotal)
            const currentAvailable = new Decimal(
              combinedBalances[assetId].balance.available,
            )
            const currentChannel = new Decimal(
              combinedBalances[assetId].balance.channel,
            )
            const currentPending = new Decimal(
              combinedBalances[assetId].balance.pending,
            )

            combinedBalances[assetId].balance.available = currentAvailable
              .plus(newDeposit)
              .toString()
            combinedBalances[assetId].balance.total = currentAvailable
              .plus(newDeposit)
              .plus(currentChannel)
              .plus(currentPending)
              .toString()
          }
          combinedBalances[assetId].dataSource = "combined"
          combinedBalances[assetId].apiBalance = apiBalanceValue.toString()
        }
        else {
          const apiBalanceValue = new Decimal(apiBalance.balance || 0)

          combinedBalances[assetId] = {
            asset_genesis: {
              asset_id: assetId,
            },
            balance: {
              available: apiBalanceValue.toString(),
              channel: "0",
              pending: "0",
              total: apiBalanceValue.toString(),
            },
            dataSource: "api-only",
          }
        }
      })

      return combinedBalances
    }
    catch (error) {
      logger.error(`TapdService.listTprBalances error:${error.message}`)

      return apiBalances
    }
  }

  return apiBalances
})

const getAssetName = withChecks(async (asset_id) => {
  const universeService = getUniverseService()
  const assetInfo = await universeService.queryAssetRoots({
    id: {
      asset_id: Buffer.from(asset_id, "hex"),
    },
  })

  if (assetInfo?.issuance_root?.asset_name) {
    return assetInfo.issuance_root.asset_name
  }
})

const sendTprAsset = withChecks(async (args) => {
  const tprService = getTprService()

  const { tap_addrs, fee_rate } = args
  const retSendAsset = await tprService.sendAsset({
    tap_addrs,
    fee_rate,
  })
  return retSendAsset
})

const getTprInfo = withChecks(async () => {
  const tprService = getTprService()
  const retGetInfo = await tprService.getInfo()
  return retGetInfo
})

const getUniverseInfo = withChecks(async () => {
  const universeService = getUniverseService()
  const retGetInfo = await universeService.info()
  return retGetInfo
})

const fundChannel = withChecks(async (args) => {
  const tapChannelService = getTapchannelService()

  const {
    asset_amount,
    asset_id,
    fee_rate_sat_per_vbyte,
    push_sat,
    node_pubkey,
  } = args

  const NODE_PUBKEY = node_pubkey || LINK_NOSTR_NODE_NPUBKEY
  if (!NODE_PUBKEY) {
    throw new Error("NODE_PUBKEY is not set")
  }

  const retIsConnectPeer = await isConnectPeer({ node_pubkey: NODE_PUBKEY })
  if (!retIsConnectPeer) {
    throw new Error("Peer not connected")
  }
  const peerPubkey = Buffer.from(NODE_PUBKEY, "hex")
  const fundChannelArgs = {
    asset_amount,
    asset_id: Buffer.from(asset_id, "hex"),
    fee_rate_sat_per_vbyte,
    peer_pubkey: peerPubkey,
  }
  if (push_sat) {
    fundChannelArgs.push_sat = push_sat
  }
  const retFundChannel = await tapChannelService.fundChannel(fundChannelArgs)
  return retFundChannel
})

const addInvoice = withChecks(async (args) => {
  const tapChannelService = getTapchannelService()

  const {
    asset_amount,
    asset_id,
    description = "",
    description_hash = "",
    expiry = 60 * 5, // 5min
    lnlinkUser,
    event_id,
  } = args
  const NODE_PUBKEY = LINK_NOSTR_NODE_NPUBKEY
  let linkUserId
  if (lnlinkUser) {
    linkUserId = lnlinkUser.id
  }
  else {
    const lndOwner = await getLNDOwner()
    if (!lndOwner) {
      throw new Error("LND owner not found")
    }
    linkUserId = lndOwner.id
  }

  if (!NODE_PUBKEY) {
    throw new Error("NODE_PUBKEY is not set")
  }
  const retIsConnectPeer = await isConnectPeer({ node_pubkey: NODE_PUBKEY })
  if (!retIsConnectPeer) {
    throw new Error("Peer not connected")
  }

  const invoice = await tapChannelService.addInvoice({
    asset_amount,
    asset_id: Buffer.from(asset_id, "hex"),
    peer_pubkey: Buffer.from(NODE_PUBKEY, "hex"),
    invoice_request: {
      memo: description,
      expiry,
      description_hash: description_hash
        ? Buffer.from(description_hash, "hex")
        : undefined,
    },
  })

  const transaction = {
    event_id,
    amount: asset_amount,
    type: "incoming",
    invoice: invoice?.invoice_result?.payment_request,
    payment_hash: null,
    create_at: null,
    expire_at: null,
    status: INVOICE_STATUS.OPEN,
    link_user_id: linkUserId,
    description: null,
    description_hash: null,
    preimage: null,
    fees_paid: null,
    settled_at: null,
    add_index: invoice?.invoice_result?.add_index,
  }
  await insertTransaction(transaction)

  return invoice
})

const sendPayment = withChecks(async (args) => {
  const tapChannelService = getTapchannelService()
  const {
    asset_amount,
    asset_id,
    payment_request,
    outgoing_chan_id,
  } = args

  const NODE_PUBKEY = LINK_NOSTR_NODE_NPUBKEY
  if (!NODE_PUBKEY) {
    throw new Error("NODE_PUBKEY is not set")
  }
  const retIsConnectPeer = await isConnectPeer({ node_pubkey: NODE_PUBKEY })
  if (!retIsConnectPeer) {
    throw new Error("Peer not connected")
  }
  const peerPubkey = Buffer.from(NODE_PUBKEY, "hex")
  const fee_limit_sat = await getPayFeeLimit({ invoice: payment_request })
  const paymentRequest = {
    payment_request,
    timeout_seconds: 60 * 2,
    fee_limit_sat,
    allow_self_payment: true,
  }

  if (outgoing_chan_id) {
    // paymentRequest.outgoing_chan_ids = [Number(outgoing_chan_id)]
    paymentRequest.outgoing_chan_id = Number(outgoing_chan_id)
  }

  const sendParams = {
    asset_amount,
    asset_id: Buffer.from(asset_id, "hex"),
    peer_pubkey: peerPubkey,
    payment_request: paymentRequest,
  }

  const retSendPayment = await tapChannelService.sendPayment(sendParams)
  return retSendPayment
})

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

const listAssets = withChecks(
  async (args = { page_index: 0, page_size: 20 }) => {
    const { page_index, page_size } = args
    const limit = page_size
    const offset = page_index * page_size
    const universeService = getUniverseService()
    const balances = await listTprBalances({ asset_id: true })

    const retListAsset = await universeService.assetRoots({
      offset,
      limit,
      with_amounts_by_id: true,
    })
    const universeRoots = retListAsset.universe_roots || []

    const assetsList = Object.entries(universeRoots).map(async ([, value]) => {
      const assetId
        = value.id?.asset_id || Object.keys(value.amounts_by_asset_id)[0]

      const decimal = await getAssetDecimal(assetId)

      const balanceInfo = balances?.[assetId]?.balance
      const availableBalance = new Decimal(balanceInfo?.available || 0)
      const channelBalance = new Decimal(balanceInfo?.channel || 0)
      const pendingBalance = new Decimal(balanceInfo?.pending || 0)
      const totalBalance = new Decimal(balanceInfo?.total || 0)

      return {
        id: assetId,
        asset_name: value?.asset_name,
        decimal,
        balance: availableBalance.toString(),
        balance_details: {
          available: availableBalance.toString(),
          channel: channelBalance.toString(),
          pending: pendingBalance.toString(),
          total: totalBalance.toString(),
        },
      }
    })
    const assetsRet = await Promise.allSettled(assetsList)

    const retAssetsList = assetsRet
      .filter(item => item.status === "fulfilled")
      .map(item => item.value)

    const cacheAssetDecimal = linkCache.get("assetDecimal") || {}
    retAssetsList.forEach((asset) => {
      cacheAssetDecimal[asset.id] = asset.decimal
    })

    linkCache.set("assetDecimal", cacheAssetDecimal)

    const sortedAssets = retAssetsList.sort((a, b) => {
      const balanceA = new Decimal(a.balance)
      const balanceB = new Decimal(b.balance)

      if (!balanceB.equals(balanceA)) {
        return balanceB.minus(balanceA).toNumber()
      }

      const nameA = a.asset_name || ""
      const nameB = b.asset_name || ""
      return nameA.localeCompare(nameB, undefined, { sensitivity: "base" })
    })

    return sortedAssets
  },
)

const decodeAssetPayReq = withChecks(async (args) => {
  const tapChannelService = getTapchannelService()
  const { invoice, asset_id } = args
  const retDecodeAssetPayReq = await tapChannelService.decodeAssetPayReq({
    pay_req_string: invoice,
    asset_id: Buffer.from(asset_id, "hex"),
  })
  return retDecodeAssetPayReq
})

async function decodeAddr(args) {
  const tprService = getTprService()
  const { addr } = args
  console.log("decodeAddr--------->", addr)
  const retDecodeAddr = await tprService.decodeAddr({
    addr,
  })
  return retDecodeAddr
}

module.exports = {
  bakeTaprootMacaroon,
  newTprAddr,
  decodeAddr,
  listTprBalances,
  listAssets,
  sendTprAsset,
  getTprInfo,
  syncUniverse,
  getUniverseInfo,
  fundChannel,
  addInvoice,
  sendPayment,
  queryRateTick,
  getAssetDecimal,
  getAssetName,
  decodeAssetPayReq,
  calculateBalanceFromUtxos,
}
