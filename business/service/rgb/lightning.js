const crypto = require("node:crypto")
const { checkObjectArgs } = require("@business/common")
const rgbClient = require("./client")

async function listPeers() {
  const ret = await rgbClient.lightning.listPeers()
  return ret
}

async function connectPeer({
  peer_pubkey_and_opt_addr,
}) {
  const connectPeerArgs = {
    peer_pubkey_and_opt_addr,
  }
  checkObjectArgs(connectPeerArgs, ["peer_pubkey_and_opt_addr"])
  const ret = await rgbClient.lightning.connectPeer(connectPeerArgs)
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

async function openChannel({
  peer_pubkey_and_opt_addr,
  capacity_sat = 30 * 10000,
  push_msat = 15 * 10000 * 1000,
  asset_amount,
  asset_id,
  isPublic = true,
  with_anchors = true,
  fee_base_msat = 0,
  fee_proportional_millionths = 0,
}) {
  const openChannelArgs = {
    peer_pubkey_and_opt_addr,
    capacity_sat,
    push_msat,
    asset_amount,
    asset_id,
    public: isPublic,
    with_anchors,
    fee_base_msat,
    fee_proportional_millionths,
  }

  checkObjectArgs(openChannelArgs, ["peer_pubkey_and_opt_addr", "capacity_sat"])
  const randomBytes = crypto.randomBytes(32)
  const temporary_channel_id = openChannelArgs.temporary_channel_id || randomBytes.toString("hex")
  openChannelArgs.temporary_channel_id = temporary_channel_id
  const ret = await rgbClient.lightning.openChannel(openChannelArgs)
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
}
