const { callRegiste } = require('../core/nostrAssetsService')
const executeWithRetry = require('../../utils/executeWithRetry')
const dayjs = require('dayjs');
const resiter = async () => {
    const registeRet = await callRegiste().catch(e => {
        console.log('callRegiste error:', e.message)
    });
    if (registeRet?.code !== 0) {
        console.log(`⚠️ Loop Register node err--->,will retry after 1 min`)
    } else {
        console.log(`✅ Loop Register node success---> will retry after 1 min`)

    }
}
const loopRegister = () => {
    console.log(`-> Start loop register node at ${dayjs().format('YYYY-MM-DD HH:mm:ss')} `);
    executeWithRetry(resiter, [], 'register', 1, 60 * 1000)
}
module.exports = loopRegister