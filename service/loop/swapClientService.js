

const { convertBuffers } = require('../../utils/index')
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

  const getLoopInQuote = (quoteRequest) => {
    return new Promise((resolve, reject) => {
      client.getLoopInQuote(quoteRequest, function (err, response) {
        if (err) {
          reject(err)
        }
        resolve(response)
      });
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

  const loopOutQuote = (quoteRequest) => {
    return new Promise((resolve, reject) => {
      client.loopOutQuote(quoteRequest, function (err, response) {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      });
    })
  }

  const loopOut = (loopOutRequest) => {
    return new Promise((resolve, reject) => {
      client.loopOut(loopOutRequest, function (err, response) {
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
    swapInfo,
    getLoopInQuote,
    loopOutQuote
  }

}
module.exports = swapClientService