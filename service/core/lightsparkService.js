const { getLNDConfigJson, writeLNDConfig } = require("../common/index");
const LightsparkClientInstance = require("../lightspark/instance");
const setClientIdAndSecret = async (args) => {
  const { client_id, client_secret } = args;
  if (!client_id || !client_secret) {
    throw new Error("client_id and client_secret are required.");
  }

  const lndConfig = getLNDConfigJson();
  lndConfig.lightspark.client_id = client_id;
  lndConfig.lightspark.client_secret = client_secret;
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
const lightsparkAddFunds = async () => {};
const lightsparkWithdraw = async () => {};

const lightsparkSend = async () => {};
const lightsparkReceive = async () => {};
