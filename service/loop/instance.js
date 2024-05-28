
const SwapClient = require('./index')
const host = process.env.LOOP_CLIENT_GRPC_HOST
const { getLoopFilePath } = require('../../utils/index.js')

const { loopMacaroonPath, loopCertfilePath } = getLoopFilePath()


const getSwapClientInstance = function () {

    const swapClientInstance = new SwapClient({
        host: host,
        certFilePath: loopCertfilePath,
        macaroonFilePath: loopMacaroonPath
    })
    console.log('swapClientInstance', swapClientInstance)
    return swapClientInstance
}
module.exports = getSwapClientInstance