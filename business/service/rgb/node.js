const { getConfig } = require("@business/common/getConfig.js")
const { getLNDConfigJson, getReadOnlyAccountSk, decryptNostrString } = require("@business/common/index")
const packageJSON = require("@package.json")
const rgbClient = require("./client")
const { getRGBStatus } = require("./manager")

const config = getConfig()

async function getCombinedNodeInfo() {
  const lndconfig = getLNDConfigJson()
  const [
    nodeInfo,
    state,
    balance,
    peers,
    retRgbStatus,
    channelList,
    rgbAssetsList,
  ] = await Promise.all([
    rgbClient.node.getNodeInfo(),
    rgbClient.node.getNodeState(),
    rgbClient.onchain.getBalance({
      skip_sync: false,
    }),
    rgbClient.lightning.listPeers({}),
    getRGBStatus(),
    rgbClient.lightning.listChannels({}),
    rgbClient.listAssets.listAssets({
      filter_asset_schemas: [],
    }),
  ])

  const readOnlyAccountSk = getReadOnlyAccountSk()

  const status = {
    state,
  }
  retRgbStatus.forEach((item) => {
    status[item.service_name] = item.status
  })
  const data = {
    pubkey: nodeInfo.pubkey,
    rgb_assets_enabled: true,
    name: lndconfig.username,
    status,
    owner: lndconfig.owner,
    node_addr: lndconfig.nodeAddr,
    balance,
    peers,
    channel_list: channelList?.channels ?? [],
    version: packageJSON.version,
    rgb_assets_list: rgbAssetsList?.nft_assets ?? [],
    read_only_account_sk: readOnlyAccountSk,
  }
  return data
}
async function getNodeState() {
  const [
    state,
    retRgbStatus,
  ] = await Promise.all([
    rgbClient.node.getNodeState(),
    getRGBStatus(),
  ])
  const status = {
    state,
  }
  retRgbStatus.forEach((item) => {
    status[item.service_name] = item.status
  })
  return status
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
  const decodeWalletPassword = await decryptNostrString(password)
  const lndConfig = getLNDConfigJson()
  const ret = await rgbClient.node.unlockNode({
    bitcoind_rpc_username: config.BITCOIND_RPCUSER,
    bitcoind_rpc_password: config.BITCOIND_RPCPASS,
    bitcoind_rpc_host: config.BITCOIND_RPCHOST?.split(":")[0],
    bitcoind_rpc_port: config.BITCOIND_RPCHOST?.split(":")[1],
    indexer_url: config.RGB_ELECTRS_HOST,
    proxy_endpoint: config.RGB_PROXY_ENDPOINT,
    password: decodeWalletPassword,
    announce_addresses: ["0.0.0.0:9735"],
    announce_alias: `rgb-${lndConfig.username}-lightning`,
  })
  return ret || true
}

module.exports = {
  getCombinedNodeInfo,
  getNodeState,
  genSeed,
  unlockNode,
}
