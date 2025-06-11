const { checkObjectArgs } = require("@business/common")
const { getConfig } = require("@business/common/getConfig.js")
const rgbClient = require("./client")

const config = getConfig()

async function sendBTC({
  address,
  amount,
  fee_rate = 5,
  skip_sync = false,
}) {
  if (!address) {
    throw new Error("address is required")
  }
  if (!amount) {
    throw new Error("amount is required")
  }
  if (amount <= 0) {
    throw new Error("amount must be greater than 0")
  }
  if (fee_rate <= 0) {
    throw new Error("fee_rate must be greater than 0")
  }
  const ret = await rgbClient.onchain.sendBTC({
    address,
    amount,
    fee_rate,
    skip_sync,
  })
  return ret
}

async function newAddress() {
  const ret = await rgbClient.onchain.getAddress()
  return ret
}

async function getBTCBalance() {
  const ret = await rgbClient.onchain.getBTCBalance({
    skip_sync: false,
  })
  return ret
}
// rgb
async function createRgbInvoice({
  asset_id,
  duration_seconds = 60 * 60,
  min_confirmations = 1,
}) {
  const ret = await rgbClient.rgb.createRgbInvoice({
    asset_id,
    duration_seconds,
    min_confirmations,
  })
  return ret
}

async function payRgbInvoice({
  invoice,
  fee_rate = 5,
  skip_sync = false,
  transport_endpoints = [config.RGB_PROXY_ENDPOINT],
}) {
  checkObjectArgs(invoice, ["invoice"])
  const ret = await rgbClient.rgb.payRgbInvoice({
    invoice,
    fee_rate,
    skip_sync,
    transport_endpoints,
  })
  return ret
}

async function decodeRgbInvoice({
  invoice,
}) {
  checkObjectArgs(invoice, ["invoice"])
  const ret = await rgbClient.rgb.decodeRgbInvoice({ invoice })
  return ret
}

async function refreshTransfers({ skip_sync = false }) {
  const ret = await rgbClient.rgb.refreshTransfers({ skip_sync })
  return ret
}

async function getAssetBalance({ asset_id }) {
  const getAssetBalanceArgs = {
    asset_id,
  }
  checkObjectArgs(getAssetBalanceArgs, ["asset_id"])
  const ret = await rgbClient.rgb.getAssetBalance(getAssetBalanceArgs)
  return ret
}

module.exports = {
  payRgbInvoice,
  newAddress,
  sendBTC,
  getBTCBalance,
  createRgbInvoice,
  decodeRgbInvoice,
  refreshTransfers,
  getAssetBalance,
}
