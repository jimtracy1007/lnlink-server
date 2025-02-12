const {
  AccountTokenAuthProvider,
  LightsparkClient,
} = require("@lightsparkdev/lightspark-sdk");

const { getLNDConfigJson } = require("../common/index");
class LightsparkClientInstance {
  static instance;
  static getInstance() {
    if (!this.instance) {
      const lndConfig = getLNDConfigJson();
      const API_TOKEN_CLIENT_ID = lndConfig.lightspark.clientId;
      const API_TOKEN_CLIENT_SECRET = lndConfig.lightspark.clientSecret;

      const client = new LightsparkClient(
        new AccountTokenAuthProvider(
          API_TOKEN_CLIENT_ID,
          API_TOKEN_CLIENT_SECRET
        )
      );
      this.instance = client;
    }
    return this.instance;
  }
}

module.exports = LightsparkClientInstance;
