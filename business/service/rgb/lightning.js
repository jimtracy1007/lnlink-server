const crypto = require("node:crypto")
const { checkObjectArgs } = require("@business/common")
const { getConfig } = require("@business/common/getConfig")
const rgbClient = require("./client")
const { getCombinedNodeInfo } = require("./node")
const config = getConfig()
const MIN_CAPACITY_SAT = 30 * 10000
const DEFAULT_PUSH_MSAT = 15 * 10000 * 1000

async function listPeers() {
  const ret = await rgbClient.lightning.listPeers()
  return ret
}

async function connectPeer({
  pubkey = config.RGB_REMOTE_NODE_PUBKEY,
  host = config.RGB_REMOTE_NODE_HOST,
  withinfo = false,
}) {
  const connectPeerArgs = {
    pubkey,
    host,
  }
  checkObjectArgs(connectPeerArgs, ["pubkey", "host"])

  const peer_pubkey_and_addr = `${pubkey}@${host}`
  const ret = await rgbClient.lightning.connectPeer({
    peer_pubkey_and_addr,
  })
  if (withinfo) {
    const nodeInfo = await getCombinedNodeInfo()
    ret.node_info = nodeInfo
  }
  return ret
}

async function disconnectPeer({
  peer_pubkey,
}) {
  const disconnectPeerArgs = {
    peer_pubkey,
  }
  checkObjectArgs(disconnectPeerArgs, ["peer_pubkey"])
  const ret = await rgbClient.lightning.disconnectPeer(disconnectPeerArgs)
  return ret
}

async function listChannels() {
  const ret = await rgbClient.lightning.listChannels()
  return ret
}
async function isConnectPeer({
  pubkey,
}) {
  const { peers = [] } = await listPeers()
  const peer = peers.find(peer => peer.pubkey === pubkey)
  return {
    is_connected: !!peer,
    peer,
  }
}
async function openChannel({
  pubkey = config.RGB_REMOTE_NODE_PUBKEY,
  host = config.RGB_REMOTE_NODE_HOST,
  capacity_sat = MIN_CAPACITY_SAT,
  push_msat,
  asset_amount,
  asset_id,
  isPublic = true,
  with_anchors = true,
  fee_base_msat = 1000,
  fee_proportional_millionths = 0,
  withinfo = false,
}) {
  const openChannelArgs = {
    pubkey,
    host,
    capacity_sat,
    push_msat,
    asset_amount,
    asset_id,
    public: isPublic,
    with_anchors,
    fee_base_msat,
    fee_proportional_millionths,
  }
  const { is_connected, peer } = await isConnectPeer({
    pubkey,
  })
  if (!is_connected) {
    throw new Error(`peer ${pubkey} is not connected`)
  }
  openChannelArgs.host = peer.host
  openChannelArgs.push_msat = asset_id ? (push_msat || DEFAULT_PUSH_MSAT) : 0
  checkObjectArgs(openChannelArgs, ["capacity_sat"])

  if (capacity_sat < MIN_CAPACITY_SAT) {
    throw new Error(`capacity_sat must be greater than ${MIN_CAPACITY_SAT}`)
  }

  openChannelArgs.peer_pubkey_and_opt_addr = `${pubkey}@${host}`
  const randomBytes = crypto.randomBytes(32)
  const temporary_channel_id = openChannelArgs.temporary_channel_id || randomBytes.toString("hex")
  openChannelArgs.temporary_channel_id = temporary_channel_id
  const ret = await rgbClient.lightning.openChannel(openChannelArgs)
  if (withinfo) {
    const nodeInfo = await getCombinedNodeInfo()
    ret.node_info = nodeInfo
  }
  return ret
}

async function closeChannel({
  channel_id,
  peer_pubkey,
  force = false,
}) {
  const closeChannelArgs = {
    channel_id,
    peer_pubkey,
    force,
  }
  checkObjectArgs(closeChannelArgs, ["channel_id", "peer_pubkey"])
  const ret = await rgbClient.lightning.closeChannel(closeChannelArgs)
  return ret
}

async function createInvoice({
  amt_msat = 3 * 1000 * 1000,
  expiry_sec = 60 * 60,
  asset_id,
  asset_amount,
  memo = "",
  preimage = "",
}) {
  const createInvoiceArgs = {
    amt_msat,
    expiry_sec,
    asset_id,
    asset_amount,
    memo,
    preimage,
  }
  if (!memo) {
    delete createInvoiceArgs.memo
  }
  if (!preimage) {
    delete createInvoiceArgs.preimage
  }
  if (!asset_id) {
    delete createInvoiceArgs.asset_id
  }
  if (!asset_amount) {
    delete createInvoiceArgs.asset_amount
  }

  const ret = await rgbClient.lightning.createInvoice(createInvoiceArgs)
  return ret
}

async function payInvoice({
  invoice,
}) {
  const payInvoiceArgs = { invoice }
  checkObjectArgs(payInvoiceArgs, ["invoice"])
  const ret = await rgbClient.lightning.payInvoice(payInvoiceArgs)
  return ret
}

async function decodeLnInvoice({
  invoice,
}) {
  const decodeInvoiceArgs = { invoice }
  checkObjectArgs(decodeInvoiceArgs, ["invoice"])
  const ret = await rgbClient.lightning.decodeLnInvoice(decodeInvoiceArgs)
  return ret
}

module.exports = {
  connectPeer,
  listChannels,
  openChannel,
  closeChannel,
  listPeers,
  disconnectPeer,
  createInvoice,
  payInvoice,
  decodeLnInvoice,
  isConnectPeer,
}
