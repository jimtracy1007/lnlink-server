const { executeWithRetry } = require('../../utils/executeWithRetry')
const { getConfigFilePath, decyptWrapperSK } = require('../../utils/index')
const dayjs = require('dayjs');
const { execSendMessage } = require('../../utils/nostrPool')
const { nip19 } = require('nostr-tools')
const { getNSTNodeInfo, getWalletState } = require('../core/nostrAssetsService')
const fs = require('fs');
const { WALLET_STATE_CODE } = require('../../constants/index')
const Logger = require('../../log4js.js');
const { getLNDConfigJson } = require('../common/index.js');
const logger = new Logger('sendAtMsg')
const sendAtMessage = async () => {
    const { lndConfigFilePath } = getConfigFilePath()
    if (!fs.existsSync(lndConfigFilePath)) {
        logger.warn('Wrapper is not initialized yet.lndConfigFilePath not exist.')
        return
    }
    const state = await getWalletState();
    logger.info(`Current wallet state is:${state}`)
    if (state !== WALLET_STATE_CODE.SERVER_ACTIVE) {
        logger.warn(`LND is not server-active yet.Currnet state is:${state}`)
        return
    }
    const nodeInfo = await getNSTNodeInfo()
    const lndConfig = getLNDConfigJson()
    const to = nip19.decode(lndConfig.officialAddr).data
    const sk = lndConfig.wrappersk

    const kind = 1;
    const nodepubkey = nodeInfo?.pubkey
    const walletBalance = nodeInfo?.balance?.confirmed_balance || 0
    const openChannelList = nodeInfo?.channelList?.openChannelList || [];
    const peers = nodeInfo?.peers?.map(item => item.pub_key) || []
    // const urls = nodeInfo?.uri || ''
    const preSendMsg = {
        nodepubkey,
        walletBalance,
        openChannelList,
        peers
    }
    const message = ` ${Buffer.from(JSON.stringify(preSendMsg)).toString('base64')} \r\n #[0]`

    const sendRet = await execSendMessage({
        message,
        sendToNostrAddress: to,
        kind,
        robotPrivatekey: sk,
    })
    logger.info(`✅ SendAtMessageToOfficial success`)

    return sendRet

}
const loopSendAtMsg = () => {
    logger.info(`-> Start loop send message to official at ${dayjs().format('YYYY-MM-DD HH:mm:ss')} `);
    executeWithRetry(sendAtMessage, [], 'SendAtMessageToOfficial', 1, 5 * 60 * 1000, logger)
}
module.exports = loopSendAtMsg
