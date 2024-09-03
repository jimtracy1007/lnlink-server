const { getWalletService } = require("../common/index.js");
const wrapperCache = require("../../utils/nodeCache.js");
const Logger = require("../../log4js.js");
const { sleep } = require("../../utils/index.js");
const logger = new Logger("default");
const listenerLndState = async () => {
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
        stateStream.on('end', async () => {
            logger.info('State stream ended, attempting to restart...');
            await sleep(5000);
            listenerLndState();
        });
        stateStream.on('error', (error) => {
            logger.error(`State stream error--->${error.message}`);
        });

        return stateStream;

    } catch (e) {
        logger.error(`subscribeState error--->${e.message}`);
        await sleep(5000);
        listenerLndState();
    }
};

module.exports = listenerLndState;
