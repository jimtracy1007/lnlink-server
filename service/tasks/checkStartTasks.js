const fs = require("fs");
const {
  getConfigFilePath,
  getCacheMacaroon,
  sleep,
} = require("../../utils/index.js");
const { getLightningService, getWalletState } = require("../common/index");
const dayjs = require("dayjs");
const Logger = require("../../log4js.js");
const logger = new Logger("default");
const wrapperCache = require("../../utils/nodeCache.js");
const { WALLET_STATE_CODE } = require("../../constants/index.js");
const loopRegister = require("./loopRegister.js");
const loopSendAtMsg = require("./loopSendNodeInfoToOfficial.js");
const loopConnectPeer = require('./loopConnectPeer.js')
const loopCheckInvoice = require("./loopCheckInvoice.js");
const loopAddFederationServer = require('./loopAddFederationServer.js')
const listenerInvoice = require('./onInvoiceChange.js')

let taskControl = { isRunningRPCActiveTasks: false, isRunningServerActiveTasks: false };
let cleanup = null;

const STATUS_CHECK_INTERVAL = 10 * 1000;
const startRPCActiveTasks = () => {
  logger.info("✅------->Tasks startRPCActiveTasks<------");
  taskControl.isRunningRPCActiveTasks = true
  loopRegister(taskControl);
};

const startServerActiveTasks = () => {
  logger.info("✅------->Tasks startServerActiveTasks<------");
  taskControl.isRunningServerActiveTasks = true
  loopSendAtMsg(taskControl)
  loopConnectPeer(taskControl)
  loopCheckInvoice(taskControl)
  // loopAddFederationServer(taskControl)
  const { clearUpListenerInvoice } = listenerInvoice(taskControl)
  cleanup = () => {
    clearUpListenerInvoice && clearUpListenerInvoice();
  }
};


const stopTasks = () => {
  taskControl.isRunningRPCActiveTasks = false;
  taskControl.isRunningServerActiveTasks = false;
  if (cleanup) cleanup();
};
const startTasks = async () => {
  try {
    while (true) {
      const walletState = await getWalletState(false);
      wrapperCache.set("walletState", walletState);
      logger.info(`✅------->Tasks checkAndRunTasks running--->walletState:${walletState}<------`);
      const { adminMacaroon } = getCacheMacaroon();
      if (!walletState || walletState < WALLET_STATE_CODE.RPC_ACTIVE) {
        logger.info(` Tasks is not running--->walletState:${walletState}`);
        stopTasks();
        await sleep(STATUS_CHECK_INTERVAL);
        continue
      }
      if (!adminMacaroon) {
        logger.info(
          `Tasks is not running--->unlockedMacaroon:${!!adminMacaroon}`
        );
        stopTasks();
        await sleep(STATUS_CHECK_INTERVAL);
        continue
      }
      if (walletState < WALLET_STATE_CODE.SERVER_ACTIVE && !taskControl.isRunningRPCActiveTasks) {
        startRPCActiveTasks();
      } else if (walletState === WALLET_STATE_CODE.SERVER_ACTIVE) {
        if (!taskControl.isRunningRPCActiveTasks) {
          startRPCActiveTasks();
        }
        if (!taskControl.isRunningServerActiveTasks) {
          startServerActiveTasks();
        }

      }
      await sleep(STATUS_CHECK_INTERVAL);
    }
  } catch (e) {
    logger.error(`checkStatus error--->${e.message}`);
    await sleep(5000);
    startTasks();
  }
};


module.exports = { startTasks, stopTasks };
