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
      const API_TOKEN_CLIENT_ID = lndConfig.lightspark.client_id;
      const API_TOKEN_CLIENT_SECRET = lndConfig.lightspark.client_secret;
      this.instance = new LightsparkClient(
        new AccountTokenAuthProvider(
          API_TOKEN_CLIENT_ID,
          API_TOKEN_CLIENT_SECRET
        )
      );
    }
    return this.instance;
  }
}

module.exports = LightsparkClientInstance;
