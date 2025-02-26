const { CLIENT_TYPE } = require("../../../../constants/index.js")
const getClient = require("./client.js")
const walletStateService = require("./walletStateService.js")
const walletUnlockerService = require("./walletUnlockerService.js")

class WalletUnlocker {
  constructor({ host, certFilePath }) {
    this.host = host
    this.certFilePath = certFilePath
  }

  _setClientType(clientType) {
    const host = this.host
    const certFilePath = this.certFilePath
    this.client = getClient(clientType, { host, certFilePath })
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
