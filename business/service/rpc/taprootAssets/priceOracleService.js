const { convertBuffers } = require("../../../utils/index")

function priceOracleService(client) {
  const queryRateTick = (request) => {
    return new Promise((resolve, reject) => {
      client.QueryAssetRates(request, (err, response) => {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      })
    })
  }

  return {
    queryRateTick,
  }
}
module.exports = priceOracleService
