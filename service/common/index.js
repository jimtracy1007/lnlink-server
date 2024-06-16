const { getConfigFilePath, decyptWrapperSK } = require('../../utils/index')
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
module.exports = {
    getLNDConfigJson
}