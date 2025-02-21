const {
  convertBuffers,
  convertHexObjToBase64Obj,
} = require("../../utils/index")
// return 0:NON_EXISTING,1:LOCKED,2:UNLOCKED,3:RPC_ACTIVE,4:SERVER_ACTIVE,255:WAITING_TO_START
function walletStateService(client) {
  const getState = () => {
    return new Promise((resolve, reject) => {
      client.getState({}, (err, response) => {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      })
    })
  }
  const subscribeState = () => {
    return client.subscribeState({})
  }

  return {
    getState,
    subscribeState,
  }
}
module.exports = walletStateService
