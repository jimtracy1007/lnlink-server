
const { convertBuffers } = require('../../utils/index')
const walletKitService = (client) => {
  const getTransaction = (request) => {
    return new Promise((resolve, reject) => {
      client.listAddresses(request, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }
  return {
    getTransaction
  }

}
module.exports = walletKitService