const lightningService = require('./lightningService.js');
const { getClient } = require('./client.js')
const { CLIENT_TYPE } = require('../../constants/index.js')

class LND {
  constructor({ host, macaroonFilePath, macaroonStr, certFilePath }) {
    this.host = host
    this.macaroonFilePath = macaroonFilePath
    this.certFilePath = certFilePath
    this.macaroonStr = macaroonStr
  }
  _setClientType(clientType) {
    const host = this.host
    const macaroonFilePath = this.macaroonFilePath
    const certFilePath = this.certFilePath
    const macaroonStr = this.macaroonStr
    this.client = getClient(clientType, { host: host, macaroonFilePath: macaroonFilePath, macaroonStr: macaroonStr, certFilePath: certFilePath })
  }
  getLightningService() {
    this._setClientType(CLIENT_TYPE.LN)
    return lightningService(this.client)
  }
}

module.exports = LND