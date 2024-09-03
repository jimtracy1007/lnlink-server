const { getWalletService } = require("../common/index.js");
const wrapperCache = require("../../utils/nodeCache.js");
const Logger = require("../../log4js.js");
const logger = new Logger("default");
const listenerLndState = () => {
    const { walletStateService } = getWalletService();
    try {
        const stateStream = walletStateService.subscribeState({});
        stateStream.on('data', async (response) => {
            logger.info(`✅ Received state event: ${response.state}`);
            wrapperCache.set('walletState', response.state);
        });
        stateStream.on('status', (status) => {
            logger.error(`State stream status--->${status}`);
        });
        stateStream.on('end', () => {
            logger.info('State stream ended, attempting to restart...');
            listenerLndState();
        });

        return stateStream;

    } catch (e) {
        logger.error(`subscribeState error--->${e.message}`);
        listenerLndState();
    }
};

module.exports = listenerLndState;
