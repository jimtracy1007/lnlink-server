const fs = require('fs');
const { getConfigFilePath, sleep } = require('../../utils/index.js')
const getWalletInstance = require('../walletUnlocker/instance.js');
const { getPendingChannel } = require('../db/lndSqliteService.js')
const { getAndCheckAddressAmount } = require('../core/channelService.js')
const dayjs = require('dayjs');
const wrapperCache = require('../../utils/nodeCache.js')
const loopCheckFundingShimChannel = async (loopTime = 10 * 1000) => {
    try {
        console.log(`-> Start loop checkFundingShimChannel at ${dayjs().format('YYYY-MM-DD HH:mm:ss')} `);
        const { lndConfigFilePath } = getConfigFilePath()
        let walletStateService = getWalletInstance().getStateService();
        while (true) {
            if (!fs.existsSync(lndConfigFilePath)) {
                await sleep(loopTime);
                continue;
            } else {
                const walletState = await walletStateService.getState();
                if (walletState?.state === 4) {
                    const retPendingChannel = await getPendingChannel();
                    if (retPendingChannel) {
                        wrapperCache.set('cancelLoopCheckFundingShimChannel', false)
                        await getAndCheckAddressAmount({
                            address: retPendingChannel.fund_addr,
                            capacity: retPendingChannel.capacity,
                            channelId: retPendingChannel.channel_id,
                            status: retPendingChannel.status
                        })
                    } else {
                        wrapperCache.set('cancelLoopCheckFundingShimChannel', true)
                    }
                }
            }

            await sleep(loopTime)
        }
    } catch (e) {
        console.log('❌loopCheckFundingShimChannel err--->', e.message)
        await sleep(loopTime)
        await loopCheckFundingShimChannel(loopTime)
    }
}

module.exports = loopCheckFundingShimChannel