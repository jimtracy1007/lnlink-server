
const LND = require('./index.js');
const { getConfigFilePath, isInit, setCacheMacaroon } = require('../../utils/index.js')
const host = process.env.GRPC_HOST
const { certFilePath } = getConfigFilePath()
const getlndInstance = function () {
    const { isMacaroonDecrypted, adminMacaroon } = isInit();
    const macaroonStr = isMacaroonDecrypted ? adminMacaroon.toString('hex') : '';
    const lndInstance = new LND({
        host: host,
        certFilePath: certFilePath,
        macaroonStr: macaroonStr,
    })
    return lndInstance
}
const getLightningService = () => {
    return getlndInstance().getLightningService();
}
const getWalletKitService = () => {
    return getlndInstance().getWalletKitService();
}
module.exports = getlndInstance
module.exports.getLightningService = getLightningService
module.exports.getWalletKitService = getWalletKitService