const lightningService = require("./lightningService.js");
const walletKitService = require("./walletkitService.js");
const singerService = require("./singerService.js");
const chainkitService = require("./chainkitService.js");
const litStatusService = require("./litStatusService.js");
const { getClient } = require("./client.js");
const { CLIENT_TYPE } = require("../../constants/index.js");

class LND {
  constructor({ host, macaroonFilePath, macaroonStr, certFilePath }) {
    this.host = host;
    this.macaroonFilePath = macaroonFilePath;
    this.certFilePath = certFilePath;
    this.macaroonStr = macaroonStr;
  }
  getCurrentClient(clientType) {
    const host = this.host;
    const macaroonFilePath = this.macaroonFilePath;
    const certFilePath = this.certFilePath;
    const macaroonStr = this.macaroonStr;
    return getClient(clientType, {
      host: host,
      macaroonFilePath: macaroonFilePath,
      macaroonStr: macaroonStr,
      certFilePath: certFilePath,
    });
  }
  getLightningService() {
    const client = this.getCurrentClient(CLIENT_TYPE.LN);
    return lightningService(client);
  }
  getWalletKitService() {
    const client = this.getCurrentClient(CLIENT_TYPE.WALLET_KIT);
    return walletKitService(client);
  }
  getSingerService() {
    const client = this.getCurrentClient(CLIENT_TYPE.SINGER);
    return singerService(client);
  }
  getChainkitService() {
    const client = this.getCurrentClient(CLIENT_TYPE.CHANIN_KIT);
    return chainkitService(client);
  }
  getLitStatusService() {
    const client = this.getCurrentClient(CLIENT_TYPE.LIT_STATUS);
    return litStatusService(client);
  }
}

module.exports = LND;
