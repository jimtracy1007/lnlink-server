const fs = require("node:fs")
const { getConfig } = require("@business/common/getConfig.js")
const { getConfigFilePath } = require("../../../utils/index.js")
const WalletUnlocker = require("./index")

const { certFilePath } = getConfigFilePath()

let walletInstance = null
function getWalletInstance() {
  const isCertFileExist = certFilePath && fs.existsSync(certFilePath)
  if (!walletInstance && isCertFileExist) {
    walletInstance = new WalletUnlocker({
      host: getConfig().LINK_GRPC_HOST,
      certFilePath,
    })
  }
  return walletInstance
}

module.exports = getWalletInstance
