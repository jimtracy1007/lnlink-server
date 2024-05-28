const swapClientService = require('./swapClientService.js');

const getClient = require('./client.js')

class SwapClient {
  constructor({ host, certFilePath, macaroonFilePath }) {
    this.host = host
    this.certFilePath = certFilePath
    this.macaroonFilePath = macaroonFilePath
  }
  _setClientType(clientType) {
    const host = this.host
    const certFilePath = this.certFilePath
    const macaroonFilePath = this.macaroonFilePath
    this.client = getClient(clientType, { host: host, certFilePath: certFilePath, macaroonFilePath: macaroonFilePath })
  }
  getSwapClientService() {
    this._setClientType('')
    return swapClientService(this.client)
  }
}

module.exports = SwapClient