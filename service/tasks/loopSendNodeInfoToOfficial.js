const { executeWithRetry } = require("../../utils/executeWithRetry");
const { getConfigFilePath, decyptWrapperSK, sleep } = require("../../utils/index");
const dayjs = require("dayjs");
const { execSendMessage } = require("../../utils/nostrPool");
const { nip19 } = require("nostr-tools");
const { getNSTNodeInfo, getWalletState } = require("../core/lndService.js");
const { getLNDConfigJson } = require("../common/index");
const fs = require("fs");
const { WALLET_STATE_CODE } = require("../../constants/index");
const Logger = require("../../log4js.js");

const logger = new Logger("sendAtMsg");
const TASK_INTERVAL = 5 * 60 * 1000
const sendAtMessage = async () => {
  const nodeInfo = await getNSTNodeInfo();
  const lndConfig = getLNDConfigJson();
  const to = nip19.decode(lndConfig.officialAddr).data;
  const sk = lndConfig.wrappersk;
  const kind = 1;
  const nodepubkey = nodeInfo?.pubkey;
  const walletBalance = nodeInfo?.balance?.confirmed_balance || 0;
  const openChannelList = nodeInfo?.channelList?.openChannelList || [];
  const peers = nodeInfo?.peers?.map((item) => item.pub_key) || [];
  // const urls = nodeInfo?.uri || ''
  const preSendMsg = {
    nodepubkey,
    walletBalance,
    openChannelList,
    peers,
  };
  const message = ` ${Buffer.from(JSON.stringify(preSendMsg)).toString(
    "base64"
  )} \r\n #[0]`;

  const sendRet = await execSendMessage({
    message,
    sendToNostrAddress: to,
    kind,
    robotPrivatekey: sk,
  });
  logger.info(`✅ Task SendAtMessageToOfficial success`);

  return sendRet;
};
const loopSendAtMsg = async (taskControl) => {
  try {
    while (taskControl.isRunningServerActiveTasks) {
      logger.info(
        `->✅ Task SendAtMessageToOfficial at ${dayjs().format(
          "YYYY-MM-DD HH:mm:ss"
        )} `
      );
      if (!taskControl.isRunningServerActiveTasks) break;
      await sendAtMessage();
      await sleep(TASK_INTERVAL);
    }

  } catch (e) {
    logger.error(
      `->Task SendAtMessageToOfficial error at ${dayjs().format("YYYY-MM-DD HH:mm:ss")},${e.message
      } `
    );
    await sleep(5000)
    loopSendAtMsg(taskControl);
  }
  /*  executeWithRetry(
     sendAtMessage,
     [],
     "SendAtMessageToOfficial",
     1,
     5 * 60 * 1000,
     logger
   ); */
};
module.exports = loopSendAtMsg;
