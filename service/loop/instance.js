
const SwapClient = require('./index')
const host = process.env.GRPC_HOST
const { isInit, getConfigFilePath } = require('../../utils/index.js')


const getSwapClientInstance = function () {
    const { certFilePath } = getConfigFilePath();
    const { isMacaroonDecrypted, loopMacaroon } = isInit();
    const macaroonStr = isMacaroonDecrypted ? loopMacaroon.toString('hex') : '';
    const swapClientInstance = new SwapClient({
        host: host,
        certFilePath: certFilePath,
        macaroonStr: macaroonStr
    })
    return swapClientInstance
}
module.exports = getSwapClientInstance