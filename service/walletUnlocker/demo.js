// @ts-nocheck
const Long = require("long");
const path = require('path')


const WalletUnlocker = require('./index')
const certFilePath = path.join(__dirname, '../../files/tls.cert');


const walletUnlocker = new WalletUnlocker({
  host: '172.27.0.3:10009',
  certFilePath: ''
})
//const lightningService = lnd.getLightningService();
const walletUnlockerService = walletUnlocker.getWalletUnlockerService();
const stateService = walletUnlocker.getStateService();
const test = async () => {
  /* const initWalletRet = await walletUnlockerService.initWallet({
    wallet_password: Buffer.from('12345678'),
  }).catch(e => {
    console.log(e.message)
  })
  console.log("🚀 ~ testLnd ~ initWalletRet:", initWalletRet) */

  /* const unlockWalletRet = await walletUnlockerService.unlockWallet({
    wallet_password: Buffer.from('11111111')
  }).catch(e => {
    console.log(e.message)
  })
  console.log("🚀 ~ testLnd ~ unlockWalletRet:", unlockWalletRet) */

  /* const changePasswordRet = await walletUnlockerService.changePassword({
    current_password: Buffer.from('11111111'),
    new_password: Buffer.from('11111111')
  }).catch(e => {
    console.log('err--->', e.message)
  })
  console.log("🚀 ~ testLnd ~ changePasswordRet:", changePasswordRet) */

  const walletStateRet = await stateService.getState();
  console.log("🚀 ~ testLnd ~ walletStateRet:", walletStateRet)

}
test();