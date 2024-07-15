
//const { convertBuffers } = require('../../utils/index')
const taprootAssetService = (client) => {
  const getInfo = (request) => {
    return new Promise((resolve, reject) => {
      client.getInfo(request, function (err, response) {
        if (err) {
          reject(err)

        }
        resolve(response)
      });
    })
  }
  return {
    getInfo
  }

}
module.exports = taprootAssetService