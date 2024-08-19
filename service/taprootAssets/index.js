const taprootAssetService = require("./taprootAssetService.js");
const universeService = require("./universeService.js");
const { getClient } = require("./client.js");
const { CLIENT_TYPE } = require("../../constants/index.js");
const tapchannelService = require("./tapchannelService.js");
const priceOracleService = require("./priceOracleService.js");
class TaprootAsset {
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
  getTaprootAssetService() {
    const client = this.getCurrentClient(CLIENT_TYPE.TAPRPC);
    return taprootAssetService(client);
  }
  getUniverseService() {
    const client = this.getCurrentClient(CLIENT_TYPE.UNIVERSE);
    return universeService(client);
  }
  getTapchannelService() {
    const client = this.getCurrentClient(CLIENT_TYPE.TAPCHANNEL);
    return tapchannelService(client);
  }
  getPriceOracleService() {
    const client = this.getCurrentClient(CLIENT_TYPE.PRICE_ORACLE);
    return priceOracleService(client);
  }
}

module.exports = TaprootAsset;
