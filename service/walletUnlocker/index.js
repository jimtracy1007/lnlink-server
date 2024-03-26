const walletUnlockerService = require('./walletUnlockerService.js');
const walletStateService = require('./walletStateService.js');
const getClient = require('./client.js')
const { CLIENT_TYPE } = require('../../constants/index.js')
class WalletUnlocker {
  constructor({ host, certFilePath }) {
    this.host = host
    this.certFilePath = certFilePath
  }
  _setClientType(clientType) {
    const host = this.host
    const certFilePath = this.certFilePath
    this.client = getClient(clientType, { host: host, certFilePath: certFilePath })
  }
  getWalletUnlockerService() {
    this._setClientType(CLIENT_TYPE.WALLET_UNLOCKER)
    return walletUnlockerService(this.client)
  }
  getStateService() {
    this._setClientType(CLIENT_TYPE.STATE)
    return walletStateService(this.client)
  }
}

module.exports = WalletUnlocker