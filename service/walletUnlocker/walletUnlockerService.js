
const { convertBuffers, convertHexObjToBase64Obj } = require('../../utils/index')
const walletUnlockerService = (client) => {

  const genSeed = ({
    aezeed_passphrase,
    seed_entropy
  }) => {
    return new Promise((resolve, reject) => {
      client.genSeed({
        aezeed_passphrase: aezeed_passphrase,
        seed_entropy: seed_entropy
      }, function (err, response) {
        if (err) {
          console.log("🚀 ~ err:", err?.message)
          reject(err)
          return
        }
        resolve(response)
      });
    })
  }
  const initWallet = (initWalletRequest) => {
    return new Promise((resolve, reject) => {
      client.initWallet(initWalletRequest, function (err, response) {
        if (err) {
          console.log("🚀 ~ err:", err?.message)
          reject(err)
          return
        }
        resolve(response)
      });
    })
  }
  const unlockWallet = (unlockWalletRequest) => {
    return new Promise((resolve, reject) => {
      client.unlockWallet(unlockWalletRequest, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(response)
      });
    })
  }

  const changePassword = (changePasswordRequest) => {
    return new Promise((resolve, reject) => {
      client.changePassword(changePasswordRequest, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        //console.log('response', JSON.stringify(response))
        resolve(response)
      });
    })
  }

  return {
    initWallet,
    unlockWallet,
    changePassword,
    genSeed
  }

}
module.exports = walletUnlockerService