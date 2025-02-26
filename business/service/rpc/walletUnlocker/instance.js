const WalletUnlocker = require("./index")

const host = process.env.GRPC_HOST
const { getConfigFilePath } = require("../../../utils/index.js")

const { certFilePath } = getConfigFilePath()

let walletInstance = null
function getWalletInstance() {
  if (!walletInstance) {
    walletInstance = new WalletUnlocker({
      host,
      certFilePath,
    })
  }
  return walletInstance
}

module.exports = getWalletInstance
