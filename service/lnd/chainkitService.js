
const { convertBuffers } = require('../../utils/index')
const chainkitService = (client) => {
  const getBestBlock = (request) => {
    return new Promise((resolve, reject) => {
      client.getBestBlock(request, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }


  return {
    getBestBlock
  }

}
module.exports = chainkitService