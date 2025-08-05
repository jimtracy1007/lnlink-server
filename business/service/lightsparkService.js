const {
  WithdrawalMode,
  BitcoinNetwork,
  InvoiceType,
} = require("@lightsparkdev/lightspark-sdk")
const { getLNDConfigJson, writeLNDConfig } = require("../common/index")
const LightsparkClientInstance = require("./rpc/lightspark/instance")

async function setClientIdAndSecret(args) {
  const {
    client_id,
    node_id,
    client_secret,
    node_password,
  } = args
  if (!client_id || !client_secret) {
    throw new Error("client_id and client_secret are required.")
  }

  const lndConfig = getLNDConfigJson()
  lndConfig.lightspark.clientId = client_id
  lndConfig.lightspark.clientSecret = client_secret
  lndConfig.lightspark.nodeId = node_id
  lndConfig.lightspark.nodePassword = node_password
  writeLNDConfig(lndConfig)
  try {
    const client = LightsparkClientInstance.getInstance()
    const account = await client.getCurrentAccount()
    const accountName = account.name

    return {
      connected: true,
      account_name: accountName,
    }
  }
  catch (e) {
    console.error(e)
    return {
      connected: false,
      error: "Could not connect to Lightspark.",
    }
  }
}

async function getLightSparkClient(withSigningKey = false) {
  const client = LightsparkClientInstance.getInstance()
  const lndConfig = getLNDConfigJson()
  const NODE_ID = lndConfig.lightspark.nodeId
  if (withSigningKey) {
    const NODE_PASSWORD = lndConfig.lightspark.nodePassword
    await client.loadNodeSigningKey(NODE_ID, {
      password: NODE_PASSWORD,
    })
  }
  return {
    NODE_ID,
    client,
  }
}

async function getLightSparkBalance() {
  const { NODE_ID, client } = await getLightSparkClient(false)
  const account = await client.getCurrentAccount()
  const node = await account.getNodes(
    client,
    1,
    [BitcoinNetwork.REGTEST],
    [NODE_ID],
  )
  const nodeEntityBalance = node?.entities[0]?.balances
  if (nodeEntityBalance) {
    const ownedBalance = Math.floor(
      nodeEntityBalance.ownedBalance.originalValue / 1000,
    )
    const usdValue
      = nodeEntityBalance.ownedBalance.preferredCurrencyValueRounded
    return {
      ownedBalance,
      usdValue,
    }
  }
  return {
    ownedBalance: 0,
    usdValue: 0,
  }
}

async function lightsparkAddFunds() {
  const { NODE_ID, client } = await getLightSparkClient(false)
  const fundingAddress = await client.createNodeWalletAddress(NODE_ID)
  return {
    address: fundingAddress,
  }
}

async function lightsparkWithdraw(args) {
  const { withdraw_sats_amt } = args
  const { NODE_ID, client } = await getLightSparkClient(true)
  const withdrawal = await client.requestWithdrawal(
    NODE_ID,
    withdraw_sats_amt,
    "bcrt1qnuyejmm2l4kavspq0jqaw0fv07lg6zv3z9z3te",
    WithdrawalMode.WALLET_THEN_CHANNELS,
  )
  return withdrawal
}

async function lightSparkSend(args) {
  const { invoice } = args
  if (!invoice) {
    throw new Error("Payment invoice is required.")
  }
  const { NODE_ID, client } = await getLightSparkClient(false)
  const payment = await client.payInvoice(NODE_ID, invoice, 50_000)
  return {
    status: payment?.status,
    paymentRequestData: {
      paymentHash: payment?.paymentRequestData?.paymentHash,
      amount: payment?.paymentRequestData?.amount?.originalValue,
      amountUnit: payment?.paymentRequestData?.amount?.originalUnit,
    },
  }
}
async function lightsparkReceive(args) {
  const { sats_amt } = args
  const { NODE_ID, client } = await getLightSparkClient(true)
  const invoice = await client.createInvoice(
    NODE_ID,
    sats_amt,
    "",
    InvoiceType.STANDARD,
  )
  return invoice
}

async function generateTestWithdrawAddr() {
  return {
    address: "bcrt1qnuyejmm2l4kavspq0jqaw0fv07lg6zv3z9z3te",
  }
}

async function generateTestSendInvoice(args) {
  const { sats_amt } = args
  const m_sats_amt = sats_amt * 1000
  const { NODE_ID, client } = await getLightSparkClient(true)
  const testInvoice = await client.createTestModeInvoice(
    NODE_ID,
    m_sats_amt,
    "",
    InvoiceType.STANDARD,
  )
  return testInvoice
}

module.exports = {
  setClientIdAndSecret,
  getLightSparkBalance,
  lightsparkAddFunds,
  lightsparkWithdraw,
  lightSparkSend,
  lightsparkReceive,
  generateTestWithdrawAddr,
  generateTestSendInvoice,
}
