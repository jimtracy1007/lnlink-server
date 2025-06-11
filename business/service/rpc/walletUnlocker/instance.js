const fs = require("node:fs")
const { getConfig } = require("@business/common/getConfig.js")

const config = getConfig()
const WalletUnlocker = require("./index")

const host = config.LINK_GRPC_HOST
const { getConfigFilePath } = require("../../../utils/index.js")

const { certFilePath } = getConfigFilePath()

let walletInstance = null
function getWalletInstance() {
  const isCertFileExist = certFilePath && fs.existsSync(certFilePath)
  // console.log("🚀 ~ getWalletInstance ~ isCertFileExist:",certFilePath, isCertFileExist)
  if (!walletInstance && isCertFileExist) {
    walletInstance = new WalletUnlocker({
      host,
      certFilePath,
    })
  }
  return walletInstance
}

module.exports = getWalletInstance
