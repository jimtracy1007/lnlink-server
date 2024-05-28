
const { convertBuffers, convertHexObjToBase64Obj, getLoopFilePath } = require('../../utils/index')
const fs = require('fs')
const grpc = require('@grpc/grpc-js');
const { loopMacaroonPath } = getLoopFilePath()
const swapClientService = (client) => {

  const getInfo = (request = {}) => {
    /*   const macaroon = fs.readFileSync(loopMacaroonPath).toString('hex');
      let meta = new grpc.Metadata();
      meta.add('macaroon', macaroon); */

    return new Promise((resolve, reject) => {
      client.getInfo(request, (err, response) => {
        if (err) {
          if (err.code === grpc.status.DEADLINE_EXCEEDED) {
            console.error('The call timed out.');
          } else {
            console.error("Error fetching info:", err);
          }
          reject(err)
        }
        resolve(response)
      },);

    })
  }

  const loopIn = (loopInRequest) => {
    return new Promise((resolve, reject) => {
      client.loopIn(loopInRequest, function (err, response) {
        if (err) {
          reject(err)
        }
        resolve(response)
      });
    })
  }

  const loopOut = (loopInRequest) => {
    return new Promise((resolve, reject) => {
      client.loopOut(loopInRequest, function (err, response) {
        if (err) {
          reject(err)
        }
        resolve(response)
      });
    })
  }

  const swapInfo = (swapInfoRequest) => {
    return new Promise((resolve, reject) => {
      client.swapInfo(swapInfoRequest, function (err, response) {
        if (err) {
          reject(err)
        }
        resolve(response)
      });
    })
  }



  return {
    getInfo,
    loopIn,
    loopOut,
    swapInfo
  }

}
module.exports = swapClientService