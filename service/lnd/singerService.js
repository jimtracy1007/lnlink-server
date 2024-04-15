
const { convertBuffers } = require('../../utils/index')
const walletKitService = (client) => {
  const signMessage = (request) => {
    return new Promise((resolve, reject) => {
      client.signMessage(request, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }

  const verifyMessage = (request) => {
    return new Promise((resolve, reject) => {
      client.verifyMessage(request, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }
  return {
    signMessage,
    verifyMessage
  }

}
module.exports = walletKitService