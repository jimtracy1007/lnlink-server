
const WalletUnlocker = require('./index')
const host = process.env.GRPC_HOST
const certFilePath = process.env.CERT_FILE_PATH
console.log("🚀 ~ host:", host)
console.log("🚀 ~ certFilePath:", certFilePath)

const getWalletInstance = function () {
    const walletInstance = new WalletUnlocker({
        host: host,
        certFilePath: certFilePath
    })
    return walletInstance
}
module.exports = getWalletInstance