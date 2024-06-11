const fs = require('fs');
const { getConfigFilePath, sleep, isInit } = require('../../utils/index.js')
const getWalletInstance = require('../walletUnlocker/instance');
const getlndInstance = require('../lnd/instance');
const { isConnectPeer } = require('../core/nostrAssetsService.js');
const dayjs = require('dayjs');
const loopConnectPeer = async (loopTime = 60 * 1000) => {
    try {
        const { lndConfigFilePath } = getConfigFilePath()
        const { isMacaroonDecrypted } = isInit();
        const NODE_PUBKEY = process.env.NOSTR_NODE_NPUBKEY
        const HOST = process.env.NOSTR_NODE_HOST
        let walletStateService = null;
        let lightningService = null;
        console.log(`-> Start loop connectPeer at ${dayjs().format('YYYY-MM-DD HH:mm:ss')} `);
        if (!process.env.NOSTR_NODE_NPUBKEY || !process.env.NOSTR_NODE_HOST) {
            return;
        }
        while (true) {
            if (!fs.existsSync(lndConfigFilePath)) {
                await sleep(loopTime);
                continue;
            } else {
                if (!walletStateService) {
                    walletStateService = getWalletInstance().getStateService();
                }

                const walletState = await walletStateService.getState();
                if (walletState?.state === 4 && isMacaroonDecrypted) {
                    if (!lightningService) {
                        lightningService = getlndInstance().getLightningService();
                    }
                    const isConnected = await isConnectPeer({});
                    if (!isConnected) {
                        await lightningService.connectPeer({
                            addr: {
                                pubkey: NODE_PUBKEY,
                                host: HOST
                            },
                            perm: true,
                            timeout: 30
                        }).catch(e => {
                            console.log('❌Loop connectPeer err--->', e.message)
                        })
                        console.log(`✅ Loop connectPeer success at ${dayjs().format('YYYY-MM-DD HH:mm:ss')}.`);
                    } else {
                        console.log(`✅ Remote peer is connected,will recheck after 1 min-->${dayjs().format('YYYY-MM-DD HH:mm:ss')}`);
                    }
                }
            }

            await sleep(loopTime)
        }
    } catch (e) {
        console.log('❌Loop connectPeer err--->', e.message)
        await sleep(loopTime)
        loopConnectPeer(loopTime)
    }
}

module.exports = loopConnectPeer