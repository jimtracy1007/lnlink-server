// @ts-nocheck


const SwapClient = require('./index.js');
// const { convertBuffers } = require("../../utils/index.js");
// const certFilePath = path.join(__dirname, '../../files/tls.cert');
// const macaroonFilePath = path.join(__dirname, '../../files/admin.macaroon');

const swapClient = new SwapClient({

    host: '127.0.0.1:8443',
    macaroonFilePath: '/Users/wjl/Documents/gamichi/2024/lnd-nostr-wrapper/docker/volumes/jim/loop/regtest/loop.macaroon',
    certFilePath: '/Users/wjl/Documents/gamichi/2024/lnd-nostr-wrapper/docker/volumes/jim/lit/tls.cert'

})
const swapService = swapClient.getSwapClientService()


const testLnd = async () => {
    const ret = await swapService.getInfo({}).catch(e => {
        console.log(e.message)
    })
    console.log("🚀 ~ testLnd ~ ret:", ret)

    /*  const loopinRet = await swapService.loopIn({ amt: 250000, max_swap_fee: 100 }).catch(e => {
         console.log(e.message)
     }) */
    /* 
        {
  id: 'a70b3b1c0658b6ae53efad898646dcb6838bb147c45c2d14a0b4a1bb310db9ad',
  htlc_address: 'bcrt1p6tyts4et5y7mhepgxp88kw5jcw5566vk5386d7lv0wvy2gwycw0qtzrq0j',
  id_bytes: <Buffer a7 0b 3b 1c 06 58 b6 ae 53 ef ad 89 86 46 dc b6 83 8b b1 47 c4 5c 2d 14 a0 b4 a1 bb 31 0d b9 ad>,
  htlc_address_p2wsh: '',
  server_message: '',
  htlc_address_p2tr: 'bcrt1p6tyts4et5y7mhepgxp88kw5jcw5566vk5386d7lv0wvy2gwycw0qtzrq0j'
}
    
    */
    //console.log("🚀 ~ testLnd ~ loopinRet:", loopinRet)

    /*  const loopoutRet = await swapService.loopOut({ amt: 250000, dest: 'bcrt1q3e0lm38e3tgy24y3a4ryt8jzvk9j5j69l8k4cu', max_swap_fee: 100, max_prepay_amt: 2000 }).catch(e => {
         console.log(e.message)
     })

     /* 
        {
            id: '139f02f57cd3a21c27e0a451f173fd671474150b72e8e06d9e67914731c6afdd',
            htlc_address: 'bcrt1peaghqdysnmlpglrgqf40qwdkrlpkv939n2ta7njfz0tw7nnn33cq0pwgxs',
            id_bytes: <Buffer 13 9f 02 f5 7c d3 a2 1c 27 e0 a4 51 f1 73 fd 67 14 74 15 0b 72 e8 e0 6d 9e 67 91 47 31 c6 af dd>,
            htlc_address_p2wsh: '',
            server_message: '',
            htlc_address_p2tr: 'bcrt1peaghqdysnmlpglrgqf40qwdkrlpkv939n2ta7njfz0tw7nnn33cq0pwgxs'
        }
     
     */
    // console.log("🚀 ~ testLnd ~ loopoutRet:", loopoutRet)

    /*  const retSwapInfo = await swapService.swapInfo({
         id: Buffer.from('139f02f57cd3a21c27e0a451f173fd671474150b72e8e06d9e67914731c6afdd', 'hex')
     }).catch(e => {
         console.log(e.message)
     })
     console.log('retSwapInfo', retSwapInfo); */

}
testLnd();