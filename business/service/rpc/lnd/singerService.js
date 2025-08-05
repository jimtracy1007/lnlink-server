const { convertBuffers } = require("../../../utils/index")

function walletKitService(client) {
  const signMessage = (request) => {
    return new Promise((resolve, reject) => {
      client.signMessage(request, (err, response) => {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      })
    })
  }

  const verifyMessage = (request) => {
    return new Promise((resolve, reject) => {
      client.verifyMessage(request, (err, response) => {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      })
    })
  }
  return {
    signMessage,
    verifyMessage,
  }
}
module.exports = walletKitService
