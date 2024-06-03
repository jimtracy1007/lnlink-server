
const LND = require('./index.js');
const path = require('path')
const fs = require('fs');
const { getConfigFilePath } = require('../../utils/index.js')
const host = process.env.GRPC_HOST
//const certFilePath = process.env.CERT_FILE_PATH

const { macaroonPath, certFilePath } = getConfigFilePath()
const getlndInstance = function () {
    const macaroonStr = fs.existsSync(macaroonPath) ? fs.readFileSync(macaroonPath).toString('hex') : '';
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