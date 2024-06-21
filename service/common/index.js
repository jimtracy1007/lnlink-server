const { getConfigFilePath, decyptWrapperSK } = require('../../utils/index')
const getWalletInstance = require('../walletUnlocker/instance.js');
const getlndInstance = require('../lnd/instance.js');
const fs = require('fs');

const getLNDConfigJson = () => {
    const { lndConfigFilePath } = getConfigFilePath()
    if (!fs.existsSync(lndConfigFilePath)) {
        throw new Error('Wrapper is not initialized yet')
    }
    let retObj = JSON.parse(fs.readFileSync(lndConfigFilePath, 'utf-8'))
    if (retObj.wrappersk) {
        retObj.wrappersk = decyptWrapperSK(retObj.wrappersk)
    }
    return retObj
}
const getWalletService = () => {
    const walletInstance = getWalletInstance();
    const walletUnlockerService = walletInstance.getWalletUnlockerService();
    const walletStateService = walletInstance.getStateService();
    return { walletUnlockerService, walletStateService }
}
const getWalletState = async () => {
    const { walletStateService } = getWalletService();
    const walletState = await walletStateService.getState();
    return walletState?.state || 0
}
const getLightningService = () => {
    return getlndInstance().getLightningService();
}
module.exports = {
    getLNDConfigJson,
    getWalletService,
    getWalletState,
    getLightningService
}