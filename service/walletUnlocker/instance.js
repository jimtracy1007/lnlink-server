
const WalletUnlocker = require('./index')
const host = process.env.GRPC_HOST
const { getConfigFilePath } = require('../../utils/index.js')

const { certFilePath } = getConfigFilePath()

let walletInstance = null
const getWalletInstance = function () {
    if (!walletInstance) {
        console.log('call getWalletInstance')
        walletInstance = new WalletUnlocker({
            host: host,
            certFilePath: certFilePath
        })
    }
    return walletInstance
}

module.exports = getWalletInstance
