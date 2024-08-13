const TaprootAsset = require("./index.js");
const { getConfigFilePath, isInit } = require("../../utils/index.js");
const host = process.env.GRPC_HOST;
const { certFilePath } = getConfigFilePath();

class TaprootAssetsInstance {
  static instance = null;
  static getInstance() {
    const { taprootMacaroon } = isInit();
    const macaroonStr = taprootMacaroon?.toString("hex");

    if (!macaroonStr) {
      throw new Error("TaprootAssets not available");
    }
    if (!TaprootAssetsInstance.instance) {
      TaprootAssetsInstance.instance = new TaprootAsset({
        host: host,
        certFilePath: certFilePath,
        macaroonStr: macaroonStr,
        //macaroonFilePath: '/Users/wjl/Documents/gamichi/2024/lnd-nostr-wrapper/docker/volumes/jim/tapd/data/regtest/admin.macaroon'
      });
      console.log(
        `start new TaprootAssets instance... ${host} ${certFilePath}`
      );
    }
    console.log(
      "🚀 ~ TaprootAssetsInstance ~ getInstance ~ macaroonStr:",
      macaroonStr?.length
    );
    return TaprootAssetsInstance.instance;
  }

  static getTaprootAssetService() {
    const tapRootAssetService =
      TaprootAssetsInstance.getInstance().getTaprootAssetService();

    if (!tapRootAssetService) {
      throw new Error("Taproot Asset Service not available");
    }
    return tapRootAssetService;
  }
  static getUniverseService() {
    const universeService =
      TaprootAssetsInstance.getInstance().getUniverseService();

    if (!universeService) {
      throw new Error("Universe Service not available");
    }
    return universeService;
  }
  static getTapchannelService() {
    const tapchannelService =
      TaprootAssetsInstance.getInstance().getTapchannelService();

    if (!tapchannelService) {
      throw new Error("Tapchannel Service not available");
    }
    return tapchannelService;
  }
}

module.exports = TaprootAssetsInstance;
