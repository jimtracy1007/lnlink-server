const { checkObjectArgs } = require("@business/common")
const { getConfig } = require("@business/common/getConfig.js")
const {
  getLNDConfigJson,
  decryptNostrString,
} = require("@business/common/index")
const Logger = require("@business/utils/log4js.js")
const packageJSON = require("@package.json")
const rgbClient = require("./client")
const logger = new Logger("rgb")
const { getReadOnlyAccountSk } = require("@business/utils/lnlink")
const { getConfigFilePath } = require("@business/utils/path")
const { getRGBStatus } = require("./manager")

async function getNodeState() {
  const stateResult = await rgbClient.node.getNodeState()
  const status = {}
  switch (stateResult) {
    case "None":
      status.state = 0
      break
    case "Locked":
      status.state = 1
      break
    case "Changing":
      status.state = 3
      break
    case "Running":
      status.state = 4
      break
    default:
      status.state = 0
  }

  return status
}
async function getCombinedNodeInfo() {
  const lndconfig = getLNDConfigJson()
  const { LINK_NAME, LINK_OWNER } = getConfig()
  const [
    nodeInfoResult,
    stateResult,
    balanceResult,
    peersResult,
    retRgbStatusResult,
    channelListResult,
    rgbAssetsListResult,
  ] = await Promise.allSettled([
    rgbClient.node.getNodeInfo(),
    getNodeState(),
    rgbClient.onchain.getBtcBalance({
      skip_sync: false,
    }),
    rgbClient.lightning.listPeers({}),
    getRGBStatus(),
    rgbClient.lightning.listChannels({}),
    rgbClient.rgb.listAssets({
      filter_asset_schemas: [],
    }),
  ])

  const readOnlyAccountSk = getReadOnlyAccountSk()

  const status = {}

  if (stateResult.status === "fulfilled") {
    status.state = stateResult.value?.state ?? null
  }
  else {
    // logger.error(`getCombinedNodeInfo - getNodeState err--->${stateResult.reason}`)
    status.state = null
  }

  if (retRgbStatusResult.status === "fulfilled") {
    retRgbStatusResult.value.forEach((item) => {
      status[item.service_name] = item.status
    })
  }

  let nodeInfo = null
  if (nodeInfoResult.status === "fulfilled") {
    nodeInfo = nodeInfoResult.value
  }

  let balance = {
    colored: {
      settled: 0,
      spendable: 0,
      future: 0,
    },
    vanilla: {
      settled: 0,
      spendable: 0,
      future: 0,
    },
  }
  if (balanceResult.status === "fulfilled") {
    balance = balanceResult.value
  }
  else {
    logger.warn(
      `getCombinedNodeInfo - getBtcBalance err--->${balanceResult.reason}`,
    )
  }

  let peers = []
  if (peersResult.status === "fulfilled") {
    peers = peersResult.value?.peers ?? []
  }
  else {
    logger.warn(`getCombinedNodeInfo - listPeers err--->${peersResult.reason}`)
  }

  let channelList = []
  if (channelListResult.status === "fulfilled") {
    channelList = channelListResult.value?.channels ?? []
  }
  else {
    logger.warn(
      `getCombinedNodeInfo - listChannels err--->${channelListResult.reason}`,
    )
  }

  let rgbAssetsList = []
  if (rgbAssetsListResult.status === "fulfilled") {
    rgbAssetsList = rgbAssetsListResult.value?.nia ?? []
  }
  else {
    logger.warn(
      `getCombinedNodeInfo - listAssets err--->${rgbAssetsListResult.reason}`,
    )
  }
  // call refreshTransfers async
  rgbClient.rgb.refreshTransfers({ skip_sync: false }).catch((e) => {
    logger.warn(`getCombinedNodeInfo - refreshTransfers err--->${e.message}`)
  })

  const data = {
    pubkey: nodeInfo?.pubkey ?? null,
    rgb_assets_enabled: true,
    name: LINK_NAME,
    status,
    owner: LINK_OWNER,
    node_addr: lndconfig.nodeAddr,
    balance,
    peers,
    channel_list: channelList,
    version: packageJSON.version,
    rgb_assets_list: rgbAssetsList,
    read_only_account_sk: readOnlyAccountSk,
  }

  return data
}

async function genSeed({ password }) {
  if (!password) {
    throw new Error("password is required")
  }
  const decodeWalletPassword = await decryptNostrString(password)
  const ret = await rgbClient.node.initNode({
    password: decodeWalletPassword,
  })
  return ret
}
async function unlockNode({ password }) {
  if (!password) {
    throw new Error("password is required")
  }
  const {
    BITCOIND_RPCHOST,
    BITCOIND_RPCUSER,
    BITCOIND_RPCPASS,
    RGB_LDK_PEER_LISTENING_PORT = 9735,
    LINK_NAME,
    RGB_ELECTRS_HOST,
    RGB_PROXY_ENDPOINT,
  } = getConfig()
  const decodeWalletPassword = await decryptNostrString(password)
  const bitcoindRpcHost = BITCOIND_RPCHOST?.split(":")[0]

  const bitcoindRpcPort = Number(BITCOIND_RPCHOST?.split(":")[1])

  const unlockNodeParams = {
    bitcoind_rpc_username: BITCOIND_RPCUSER,
    bitcoind_rpc_password: BITCOIND_RPCPASS,
    bitcoind_rpc_host: bitcoindRpcHost,
    bitcoind_rpc_port: bitcoindRpcPort,
    indexer_url: RGB_ELECTRS_HOST,
    proxy_endpoint: RGB_PROXY_ENDPOINT,
    password: decodeWalletPassword,
    announce_addresses: [`0.0.0.0:${RGB_LDK_PEER_LISTENING_PORT}`],
    announce_alias: `rgb-${LINK_NAME}-lightning`,
  }

  const ret = await rgbClient.node.unlockNode(unlockNodeParams)
  return ret || true
}
async function backupNode({ password }) {
  const { rgbBackupPath } = getConfigFilePath()
  const args = {
    password,
    backup_path: rgbBackupPath,
  }
  checkObjectArgs(args, ["password", "backup_path"])
  const state = await getNodeState()
  if (state.state === 4) {
    await rgbClient.node.lockNode()
  }
  const decodeWalletPassword = await decryptNostrString(password)
  args.password = decodeWalletPassword
  const ret = await rgbClient.node.backupNode(args)
  return ret || true
}

async function restoreNode({ password }) {
  const { rgbBackupPath } = getConfigFilePath()
  const args = {
    password,
    backup_path: rgbBackupPath,
  }
  const state = await getNodeState()
  if (state.state === 4) {
    await rgbClient.node.lockNode()
  }
  checkObjectArgs(args, ["password", "backup_path"])
  const decodeWalletPassword = await decryptNostrString(password)
  args.password = decodeWalletPassword
  const ret = await rgbClient.node.restoreNode(args)
  return ret || true
}
module.exports = {
  getCombinedNodeInfo,
  getNodeState,
  genSeed,
  unlockNode,
  backupNode,
  restoreNode,
}
