const { callRegiste } = require('../core/nostrAssetsService')
const executeWithRetry = require('../../utils/executeWithRetry')
const dayjs = require('dayjs');
const { getLNDConfigJson } = require('../common/index')
const { isInit } = require('../../utils/index')
const Logger = require('../../log4js.js')
const logger = new Logger('Register')
const resiter = async () => {
    try {
        const { isMacaroonDecrypted } = isInit();
        getLNDConfigJson()
        if (!isMacaroonDecrypted) {
            logger.info('-> Wallet is not unlock,register will not execute.')
            return;
        }
    } catch (e) {
        logger.info('-> Wrapper is not initialized yet,register will not execute.')
        return;
    }
    const registeRet = await callRegiste()
    if (registeRet?.code !== 0) {
        logger.info(`⚠️ Loop Register node err--->,will retry after 1 min`)
    } else {
        logger.info(`✅ Loop Register node success---> will retry after 1 min`)

    }

}
const loopRegister = () => {
    logger.info(`-> Start loop register node at ${dayjs().format('YYYY-MM-DD HH:mm:ss')} `);
    executeWithRetry(resiter, [], 'register', 1, 60 * 1000, logger)
}
module.exports = loopRegister