
const SwapClient = require('./index')
const host = process.env.LIT_CLIENT_GRPC_HOST
const { getLoopFilePath } = require('../../utils/index.js')
const { loopCertfilePath, loopMacaroonPath } = getLoopFilePath()

const getSwapClientInstance = function () {


    const swapClientInstance = new SwapClient({
        host: host,
        certFilePath: loopCertfilePath,
        macaroonFilePath: loopMacaroonPath
    })
    return swapClientInstance
}
module.exports = getSwapClientInstance