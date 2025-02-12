const { getLNDConfigJson, writeLNDConfig } = require("../common/index");
const LightsparkClientInstance = require("../lightspark/instance");
const {
  WithdrawalMode,
  BitcoinNetwork,
  InvoiceType,
} = require("@lightsparkdev/lightspark-sdk");
const setClientIdAndSecret = async (args) => {
  const { client_id, node_id, client_secret, node_password } = args;
  if (!client_id || !client_secret) {
    throw new Error("client_id and client_secret are required.");
  }

  const lndConfig = getLNDConfigJson();
  lndConfig.lightspark.clientId = client_id;
  lndConfig.lightspark.clientSecret = client_secret;
  lndConfig.lightspark.nodeId = node_id;
  lndConfig.lightspark.nodePassword = node_password;
  writeLNDConfig(lndConfig);
  try {
    const client = LightsparkClientInstance.getInstance();
    const account = await client.getCurrentAccount();
    const accountName = account.name;
  } catch (e) {
    return {
      connected: false,
      error: "Could not connect to Lightspark.",
    };
  }
  return {
    connected: true,
    account_name: accountName,
  };
};

const getLightSparkClient = async (withSigningKey = false) => {
  const client = LightsparkClientInstance.getInstance();
  const lndConfig = getLNDConfigJson();
  const NODE_ID = lndConfig.lightspark.nodeId;
  if (withSigningKey) {
    const NODE_PASSWORD = lndConfig.lightspark.nodePassword;
    const retLoadSigningKey = await client.loadNodeSigningKey(NODE_ID, {
      password: NODE_PASSWORD,
    });
  }
  return {
    NODE_ID,
    client,
  };
};

const getLightSparkBalance = async () => {
  const { NODE_ID, client } = await getLightSparkClient(false);
  const account = await client.getCurrentAccount();
  let node = await account.getNodes(
    client,
    1,
    [BitcoinNetwork.REGTEST],
    [NODE_ID]
  );
  const nodeEntityBalance = node?.entities[0]?.balances;
  if (nodeEntityBalance) {
    const ownedBalance = Math.floor(
      nodeEntityBalance.ownedBalance.originalValue / 1000
    );
    const usdValue =
      nodeEntityBalance.ownedBalance.preferredCurrencyValueRounded;
    return {
      ownedBalance,
      usdValue,
    };
  }
  return {
    ownedBalance: 0,
    usdValue: 0,
  };
};

const lightsparkAddFunds = async () => {
  const { NODE_ID, client } = await getLightSparkClient(false);
  const fundingAddress = await client.createNodeWalletAddress(NODE_ID);
  return {
    address: fundingAddress,
  };
};

const lightsparkWithdraw = async (args) => {
  const { withdraw_sats_amt, to_address } = args;
  const { NODE_ID, client } = await getLightSparkClient(true);
  const withdrawal = await client.requestWithdrawal(
    NODE_ID,
    withdraw_sats_amt,
    "bcrt1qnuyejmm2l4kavspq0jqaw0fv07lg6zv3z9z3te",
    WithdrawalMode.WALLET_THEN_CHANNELS
  );
  return withdrawal;
};

const lightsparkSend = async (args) => {
  const { invoice } = args;
  if (!invoice) {
    throw new Error("Payment invoice is required.");
  }
  const { NODE_ID, client } = await getLightSparkClient(false);
  const payment = await client.payInvoice(NODE_ID, invoice, 50_000);
  return {
    status: payment?.status,
    paymentRequestData: {
      paymentHash: payment?.paymentRequestData?.paymentHash,
      amount: payment?.paymentRequestData?.amount?.originalValue,
      amountUnit: payment?.paymentRequestData?.amount?.originalUnit,
    },
  };
};
const lightsparkReceive = async (args) => {
  const { sats_amt } = args;
  const { NODE_ID, client } = await getLightSparkClient(true);
  const invoice = await client.createInvoice(
    NODE_ID,
    sats_amt,
    "",
    InvoiceType.STANDARD
  );
  return invoice;
};

const generateTestWithdrawAddr = async () => {
  return {
    address: "bcrt1qnuyejmm2l4kavspq0jqaw0fv07lg6zv3z9z3te",
  };
};

const generateTestSendInvoice = async (args) => {
  const { sats_amt } = args;
  const m_sats_amt = sats_amt * 1000;
  const { NODE_ID, client } = await getLightSparkClient(true);
  const testInvoice = await client.createTestModeInvoice(
    NODE_ID,
    m_sats_amt,
    "",
    InvoiceType.STANDARD
  );
  return testInvoice;
};

module.exports = {
  getLightSparkBalance,
  lightsparkAddFunds,
  lightsparkWithdraw,
  lightsparkSend,
  lightsparkReceive,
  generateTestWithdrawAddr,
  generateTestSendInvoice,
};
