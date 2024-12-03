const { convertBuffers } = require("../../utils/index");
const priceOracleService = (client) => {
  const queryRateTick = (request) => {
    return new Promise((resolve, reject) => {
      client.QueryAssetRates(request, function (err, response) {
        if (err) {
          reject(err);
        }
        resolve(convertBuffers(response));
      });
    });
  };

  return {
    queryRateTick,
  };
};
module.exports = priceOracleService;
