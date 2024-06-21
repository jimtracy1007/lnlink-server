const executeWithRetry = require('../../utils/executeWithRetry')
const { getConfigFilePath, decyptWrapperSK } = require('../../utils/index')
const dayjs = require('dayjs');
const { execSendMessage } = require('../../utils/nostrPool')
const { nip19 } = require('nostr-tools')
const { getNSTNodeInfo, getWalletState } = require('../core/nostrAssetsService')
const fs = require('fs');
const { WALLET_STATE_CODE } = require('../../constants/index')
const sendAtMessage = async () => {
    try {

        const { lndConfigFilePath } = getConfigFilePath()
        if (!fs.existsSync(lndConfigFilePath)) {
            console.log('Wrapper is not initialized yet')
            return
        }
        const state = await getWalletState();
        if (state !== WALLET_STATE_CODE.SERVER_ACTIVE) {
            console.log('LND is not server-active yet.')
            return
        }
        const nodeInfo = await getNSTNodeInfo()

        const lndConfig = JSON.parse(fs.readFileSync(lndConfigFilePath, 'utf-8'))

        const to = nip19.decode(lndConfig.officialAddr).data
        const sk = decyptWrapperSK(lndConfig.wrappersk);

        const kind = 1;
        const nodepubkey = nodeInfo?.pubkey
        const walletBalance = nodeInfo?.balance?.confirmed_balance || 0
        const openChannelList = nodeInfo?.channelList?.openChannelList || [];
        const peers = nodeInfo?.peers?.map(item => item.pub_key) || []
        const urls = nodeInfo?.uri || ''
        const message = `Node ${nodepubkey},\r\nWalletBalance:${walletBalance},\r\n Peers:${JSON.stringify(peers)} \r\nOpenChannelList:${JSON.stringify(openChannelList)},\r\nUrls:${urls}.\n #[0]`;

        const sendRet = await execSendMessage({
            message,
            sendToNostrAddress: to,
            kind,
            robotPrivatekey: sk,
        })
        if (sendRet) {
            console.log(`✅ Loop Send node info to official success:${message}`)
        }
    } catch (e) {
        console.log(`Loop Send node info to official Error:${e.message}`)
    }

}
const loopSendAtMsg = () => {
    console.log(`-> Start loop send message to official at ${dayjs().format('YYYY-MM-DD HH:mm:ss')} `);
    executeWithRetry(sendAtMessage, [], 'SendAtMessageToOfficial', 1, 5 * 60 * 1000)
}
module.exports = loopSendAtMsg
