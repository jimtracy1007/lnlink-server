
const { convertBuffers } = require('../../utils/index')
const walletKitService = (client) => {
  const getTransaction = (request) => {
    return new Promise((resolve, reject) => {
      client.listAddresses(request, function (err, response) {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      });
    })
  }

  const deriveKey = (request) => {
    return new Promise((resolve, reject) => {
      client.deriveKey(request, function (err, response) {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      });
    })
  }

  const listUnspent = (request) => {
    return new Promise((resolve, reject) => {
      client.listUnspent(request, function (err, response) {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      });
    })
  }

  const importPublicKey = (request) => {
    return new Promise((resolve, reject) => {
      client.importPublicKey(request, function (err, response) {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      });
    })
  }

  return {
    getTransaction,
    deriveKey,
    importPublicKey,
    listUnspent
  }

}
module.exports = walletKitService