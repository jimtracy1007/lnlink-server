const { checkObjectArgs } = require("@business/common")
const { getConfig } = require("@business/common/getConfig.js")
const rgbClient = require("./client")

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
  const ret = await rgbClient.onchain.sendBtc({
    address,
    amount,
    fee_rate,
    skip_sync,
  })
  refreshTransfers({ skip_sync: false })
  return ret
}

async function newAddress() {
  const ret = await rgbClient.onchain.getAddress()
  return ret
}

async function getBTCBalance() {
  const ret = await rgbClient.onchain.getBtcBalance({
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
  refreshTransfers({ skip_sync: false })
  return ret
}

async function payRgbInvoice({
  invoice,
  asset_id,
  amount,
  fee_rate = 5,
  skip_sync = false,
  transport_endpoints = [getConfig().RGB_PROXY_ENDPOINT],
}) {
  checkObjectArgs({
    invoice,
    asset_id,
    amount,
  }, ["invoice", "asset_id", "amount"])
  const ret = await rgbClient.rgb.payRgbInvoice({
    invoice,
    asset_id,
    amount,
    fee_rate,
    skip_sync,
    transport_endpoints,
  })
  refreshTransfers({ skip_sync: false })
  return ret
}

async function decodeRgbInvoice({
  invoice,
}) {
  checkObjectArgs({ invoice }, ["invoice"])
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
/*
"up_to": true,
    "num": 100,
    "size": 300000,
    "fee_rate": 5,
    "skip_sync": false
*/
async function createUtxos({
  up_to = true,
  num,
  size,
  fee_rate = 5,
  skip_sync = false,
}) {
  const createUtxosArgs = {
    up_to,
    num,
    size,
    fee_rate,
    skip_sync,
  }
  checkObjectArgs(createUtxosArgs, ["up_to", "num", "size", "fee_rate", "skip_sync"])
  const ret = await rgbClient.onchain.createUtxos(createUtxosArgs)
  refreshTransfers({ skip_sync: false })
  return ret
}

async function listUnspents({
  skip_sync = false,
}) {
  const listUnspentsArgs = {
    skip_sync,
  }
  const ret = await rgbClient.onchain.listUnspents(listUnspentsArgs)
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
  createUtxos,
  listUnspents,
}
