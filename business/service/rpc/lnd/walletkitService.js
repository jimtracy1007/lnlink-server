const { convertBuffers } = require("../../../utils/index")

function walletKitService(client) {
  const getTransaction = (request) => {
    return new Promise((resolve, reject) => {
      client.listAddresses(request, (err, response) => {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      })
    })
  }

  const deriveKey = (request) => {
    return new Promise((resolve, reject) => {
      client.deriveKey(request, (err, response) => {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      })
    })
  }

  const listUnspent = (request) => {
    return new Promise((resolve, reject) => {
      client.listUnspent(request, (err, response) => {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      })
    })
  }

  const importPublicKey = (request) => {
    return new Promise((resolve, reject) => {
      client.importPublicKey(request, (err, response) => {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      })
    })
  }

  return {
    getTransaction,
    deriveKey,
    importPublicKey,
    listUnspent,
  }
}
module.exports = walletKitService
