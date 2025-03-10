const { convertBuffers } = require("../../../utils/index")

function chainkitService(client) {
  const getBestBlock = (request) => {
    return new Promise((resolve, reject) => {
      client.getBestBlock(request, (err, response) => {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      })
    })
  }

  return {
    getBestBlock,
  }
}
module.exports = chainkitService
