// @ts-nocheck


const SwapClient = require('./index.js');
// const { convertBuffers } = require("../../utils/index.js");
// const certFilePath = path.join(__dirname, '../../files/tls.cert');
// const macaroonFilePath = path.join(__dirname, '../../files/admin.macaroon');

const swapClient = new SwapClient({

    host: '127.0.0.1:11010',
    macaroonFilePath: '/Users/wjl/Documents/gamichi/2024/loop/regtest/loop/regtest/loop.macaroon',
    certFilePath: '/Users/wjl/Documents/gamichi/2024/loop/regtest/loop/regtest/tls.cert'

})
const swapService = swapClient.getSwapClientService()


const testLnd = async () => {
    const ret = await swapService.getInfo({}).catch(e => {
        console.log(e.message)
    })
    console.log("🚀 ~ testLnd ~ ret:", ret)
}
testLnd();