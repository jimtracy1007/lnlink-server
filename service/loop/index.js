const swapClientService = require('./swapClientService.js');

const getClient = require('./client.js')

class SwapClient {
  constructor({ host, macaroonFilePath, macaroonStr, certFilePath }) {
    this.host = host
    this.macaroonFilePath = macaroonFilePath
    this.certFilePath = certFilePath
    this.macaroonStr = macaroonStr
  }
  getCurrentClient(clientType) {
    const host = this.host
    const macaroonFilePath = this.macaroonFilePath
    const certFilePath = this.certFilePath
    const macaroonStr = this.macaroonStr
    return getClient(clientType, { host: host, macaroonFilePath: macaroonFilePath, macaroonStr: macaroonStr, certFilePath: certFilePath })
  }
  getSwapClientService() {
    const client = this.getCurrentClient('')
    return swapClientService(client)
  }
}

module.exports = SwapClient