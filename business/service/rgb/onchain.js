const { getConfig } = require("@business/common/getConfig.js")
const rgbClient = require("./client")

const config = getConfig()
async function sendAsset({
  asset_id,
  amount,
  recipient_id,
  donation = false,
  fee_rate = 5,
  min_confirmations = 1,
  transport_endpoints = [config.RGB_PROXY_ENDPOINT],
  skip_sync = false,
}) {
  if (!asset_id) {
    throw new Error("asset_id is required")
  }
  if (!amount) {
    throw new Error("amount is required")
  }
  if (!recipient_id) {
    throw new Error("recipient_id is required")
  }
  const ret = await rgbClient.rgb.sendAsset({
    asset_id,
    amount,
    recipient_id,
    donation,
    fee_rate,
    min_confirmations,
    transport_endpoints,
    skip_sync,
  })
  return ret
}

module.exports = {
  sendAsset,
}
