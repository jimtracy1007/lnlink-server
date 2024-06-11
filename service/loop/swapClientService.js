


const swapClientService = (client) => {

  const getInfo = (request = {}) => {
    return new Promise((resolve, reject) => {
      client.getInfo(request, (err, response) => {
        if (err) {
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