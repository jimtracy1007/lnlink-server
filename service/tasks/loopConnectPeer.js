const fs = require('fs');
const { getConfigFilePath, sleep, isInit, caculateMemoryUsage } = require('../../utils/index.js')
const getWalletInstance = require('../walletUnlocker/instance');
const { getLightningService } = require('../common/index');
const { isConnectPeer } = require('../core/nostrAssetsService.js');
const dayjs = require('dayjs');
const executeWithRetry = require('../../utils/executeWithRetry')
const Logger = require('../../log4js.js')
const logger = new Logger('loopConnectPeer')
const connectPeer = async () => {

    const { lndConfigFilePath } = getConfigFilePath()
    const { isMacaroonDecrypted } = isInit();
    const NODE_PUBKEY = process.env.NOSTR_NODE_NPUBKEY
    const HOST = process.env.NOSTR_NODE_HOST

    logger.info(`-> Start loop connectPeer at ${dayjs().format('YYYY-MM-DD HH:mm:ss')} `);
    if (!process.env.NOSTR_NODE_NPUBKEY || !process.env.NOSTR_NODE_HOST) {
        throw new Error('Remote peer info is not set yet.')
    }

    if (!fs.existsSync(lndConfigFilePath)) {
        logger.info('Wrapper is not initialized yet')
        throw new Error('Wrapper is not initialized yet')
    } else {
        const walletStateService = getWalletInstance().getStateService();
        const walletState = await walletStateService.getState();
        if (walletState?.state === 4 && isMacaroonDecrypted) {
            const lightningService = getLightningService();
            const isConnected = await isConnectPeer({});
            logger.info("✅ loopConnectPeer ~ isConnected:", !!isConnected)
            if (!isConnected) {
                const ret = await lightningService.connectPeer({
                    addr: {
                        pubkey: NODE_PUBKEY,
                        host: HOST
                    },
                    perm: true,
                    timeout: 30
                })
                logger.info(`✅ Loop connectPeer succes.`);
                return ret;
            } else {
                logger.info(`✅ Remote peer is connected,will recheck after 1 min`);
                return true
            }
        }
    }

}
const loopConnectPeer = () => {
    executeWithRetry(connectPeer, [], 'connectPeer', 1, 60 * 1000, logger)
}

module.exports = loopConnectPeer