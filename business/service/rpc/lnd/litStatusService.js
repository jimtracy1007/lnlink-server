const { convertBuffers } = require("../../../utils/index")

function litStatusService(client) {
  const subServerStatus = (request) => {
    return new Promise((resolve, reject) => {
      client.subServerStatus(request, (err, response) => {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      })
    })
  }
  return {
    subServerStatus,
  }
}
module.exports = litStatusService
