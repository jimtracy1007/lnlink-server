const { getConfig } = require("@business/common/getConfig.js")

const config = getConfig()

const { getConfigFilePath, getCacheMacaroon } = require("../../../utils/index.js")
const LND = require("./index.js")

const host = config.LINK_GRPC_HOST
const { certFilePath } = getConfigFilePath()

class LndInstance {
  static lndInstance = null

  static getLndInstance() {
    const { isMacaroonDecrypted, adminMacaroon } = getCacheMacaroon()

    const macaroonStr = isMacaroonDecrypted
      ? adminMacaroon.toString("hex")
      : ""
    if (!macaroonStr) {
      throw new Error("Lnd service not available.")
    }
    if (!LndInstance.lndInstance && macaroonStr) {
      console.log(`start new LND instance... ${host} ${certFilePath}`)
      LndInstance.lndInstance = new LND({
        host,
        certFilePath,
        macaroonStr,
      })
    }

    return LndInstance.lndInstance
  }

  static getLightningService() {
    return LndInstance.getLndInstance().getLightningService()
  }

  static getWalletKitService() {
    return LndInstance.getLndInstance().getWalletKitService()
  }

  static getLitStatusService() {
    return LndInstance.getLndInstance().getLitStatusService()
  }
}

module.exports = LndInstance
