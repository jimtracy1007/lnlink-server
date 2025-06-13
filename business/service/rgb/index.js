const {
  closeChannel,
  connectPeer,
  createInvoice,
  decodeLnInvoice,
  disconnectPeer,
  listPeers,
  openChannel,
  payInvoice,
  listChannels,
} = require("./lightning")
const {
  getRGBStatus,
  restartRGB,
  startRGB,
  stopRGB,
} = require("./manager")
const {
  genSeed,
  getCombinedNodeInfo,
  getNodeState,
  unlockNode,
} = require("./node")
const {
  createRgbInvoice,
  decodeRgbInvoice,
  getAssetBalance,
  getBTCBalance,
  newAddress,
  payRgbInvoice,
  refreshTransfers,
  sendBTC,
} = require("./onchain")

module.exports = {
  getCombinedNodeInfo,
  getNodeState,
  genSeed,
  unlockNode,
  listPeers,
  openChannel,
  closeChannel,
  connectPeer,
  disconnectPeer,
  createInvoice,
  payInvoice,
  decodeLnInvoice,
  createRgbInvoice,
  payRgbInvoice,
  decodeRgbInvoice,
  refreshTransfers,
  getAssetBalance,
  startRGB,
  getRGBStatus,
  stopRGB,
  restartRGB,
  getBTCBalance,
  newAddress,
  sendBTC,
  listChannels
}
