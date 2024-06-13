const { callRegiste } = require('../core/nostrAssetsService')
const wrapperCache = require('../../utils/nodeCache')
const executeWithRetry = require('../../utils/executeWithRetry')
const dayjs = require('dayjs');
const resiter = async () => {
    const registeRet = await callRegiste().catch(e => {
        console.log('callRegiste error:', e.message)
    });
    const hasRegistered = wrapperCache.get('hasRegistered')
    if (!hasRegistered) {
        if (registeRet?.code !== 0) {
            console.log(`⚠️ Loop Register node err--->,will retry after 1 min`, registeRet?.message)
        } else {
            console.log(`✅ Loop Register node success---> will retry after 1 min`)
            wrapperCache.set('hasRegistered', true)
        }
    }
}
const loopRegister = () => {
    console.log(`-> Start loop register node at ${dayjs().format('YYYY-MM-DD HH:mm:ss')} `);
    executeWithRetry(resiter, 'register', 1, 60 * 1000)
}
module.exports = loopRegister