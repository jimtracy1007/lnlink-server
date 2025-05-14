const { getConfig } = require("@business/common/getConfig.js")

const config = getConfig()
const { getConfigFilePath, getCacheMacaroon } = require("../../../utils/index.js")
const TaprootAsset = require("./index.js")

const host = config.LINK_GRPC_HOST
const { certFilePath } = getConfigFilePath()

class TaprootAssetsInstance {
  static instance = null
  static getInstance() {
    if (!TaprootAssetsInstance.instance) {
      const { isMacaroonDecrypted, taprootMacaroon } = getCacheMacaroon()

      const macaroonStr = isMacaroonDecrypted
        ? taprootMacaroon.toString("hex")
        : ""
      if (!macaroonStr) {
        throw new Error("Taproot Asset Service not available.")
      }
      TaprootAssetsInstance.instance = new TaprootAsset({
        host,
        certFilePath,
        macaroonStr,
        // macaroonFilePath: originTaprootMacaroonPath,
      })
      console.log(
        `start new TaprootAssets instance... ${host} ${certFilePath}`,
      )
    }

    return TaprootAssetsInstance.instance
  }

  static getTaprootAssetService() {
    const tapRootAssetService
      = TaprootAssetsInstance.getInstance().getTaprootAssetService()

    if (!tapRootAssetService) {
      throw new Error("Taproot Asset Service not available")
    }
    return tapRootAssetService
  }

  static getUniverseService() {
    const universeService
      = TaprootAssetsInstance.getInstance().getUniverseService()

    if (!universeService) {
      throw new Error("Universe Service not available")
    }
    return universeService
  }

  static getTapchannelService() {
    const tapchannelService
      = TaprootAssetsInstance.getInstance().getTapchannelService()

    if (!tapchannelService) {
      throw new Error("Tapchannel Service not available")
    }
    return tapchannelService
  }

  static getPriceOracleService() {
    const priceOracleService
      = TaprootAssetsInstance.getInstance().getPriceOracleService()

    if (!priceOracleService) {
      throw new Error("Price Oracle Service not available")
    }
    return priceOracleService
  }
}

module.exports = TaprootAssetsInstance
