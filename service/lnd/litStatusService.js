const { convertBuffers } = require("../../utils/index");
const litStatusService = (client) => {
  const subServerStatus = (request) => {
    return new Promise((resolve, reject) => {
      client.subServerStatus(request, function (err, response) {
        if (err) {
          reject(err);
          return;
        }
        resolve(convertBuffers(response));
      });
    });
  };
  return {
    subServerStatus,
  };
};
module.exports = litStatusService;
