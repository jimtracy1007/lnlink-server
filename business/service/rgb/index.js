const assetApi = require("./asset")
const channelApi = require("./channel")
/**
 * RGB Service API Index File
 */
const nodeApi = require("./node")
const offchainApi = require("./offchain")
const onchainApi = require("./onchain")
const swapApi = require("./swap")

module.exports = {
  // Node Management APIs
  node: nodeApi,

  // Asset Management APIs
  asset: assetApi,

  // Channel Management APIs
  channel: channelApi,

  // Off-chain Payment APIs
  offchain: offchainApi,

  // On-chain Operation APIs
  onchain: onchainApi,

  // Asset Swap APIs
  swap: swapApi,
}
