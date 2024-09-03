const fs = require("fs");
const { getConfigFilePath, getCacheMacaroon, sleep } = require("../../utils/index.js");
const getWalletInstance = require("../walletUnlocker/instance");
const { getLightningService } = require("../common/index");
const { isConnectPeer } = require("../core/lndService.js");
const dayjs = require("dayjs");
const { executeWithRetry } = require("../../utils/executeWithRetry");
const Logger = require("../../log4js.js");
const logger = new Logger("connectPeer");
const TASK_INTERVAL = 3 * 60 * 1000
const connectPeer = async () => {
  const NODE_PUBKEY = process.env.NOSTR_NODE_NPUBKEY;
  const HOST = process.env.NOSTR_NODE_HOST;
  if (!process.env.NOSTR_NODE_NPUBKEY || !process.env.NOSTR_NODE_HOST) {
    throw new Error("Remote peer info is not set yet.");
  }
  const isConnected = await isConnectPeer({});
  logger.info(`√ loopConnectPeer ~ isConnected:${!!isConnected}`);
  if (!isConnected) {
    let lightningService = getLightningService();
    await lightningService.connectPeer({
      addr: {
        pubkey: NODE_PUBKEY,
        host: HOST,
      },
      perm: true,
      timeout: 30,
    });
    logger.info(`√Task LoopConnectPeer succes.`);
    //return ret;
  } else {
    logger.info(`√ Remote peer is connected,will recheck after 1 min`);
    //return true
  }

};
const loopConnectPeer = async (taskControl) => {
  try {
    while (taskControl.isRunningServerActiveTasks) {
      logger.info(
        `->✅ Task loopConnectPeer at ${dayjs().format("YYYY-MM-DD HH:mm:ss")} `
      );
      if (!taskControl.isRunningServerActiveTasks) break;
      await connectPeer();
      await sleep(TASK_INTERVAL);
    }

  } catch (e) {
    logger.error(
      `-> Task loopConnectPeer at ${dayjs().format("YYYY-MM-DD HH:mm:ss")},${e.message
      } `
    );
    await sleep(5000)
    loopConnectPeer(taskControl);
  }
  //executeWithRetry(connectPeer, [], "connectPeer", 1, 60 * 1000, logger);
};

module.exports = loopConnectPeer;
