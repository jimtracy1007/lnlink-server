
const WalletUnlocker = require('./index')
const host = process.env.GRPC_HOST
const { getConfigFilePath } = require('../../utils/index.js')

const { certFilePath } = getConfigFilePath()

let walletInstance = null
const getWalletInstance = function () {
    if (!walletInstance) {
        walletInstance = new WalletUnlocker({
            host: host,
            certFilePath: certFilePath
        })
    }
    return walletInstance
}
const getWalletUnlockerService = () => {
    return getWalletInstance().getWalletUnlockerService();
}
const getWalletStateService = () => {
    return getWalletInstance().getStateService();
}

module.exports.getWalletStateService = getWalletStateService
module.exports.getWalletUnlockerService = getWalletUnlockerService
module.exports = getWalletInstance
