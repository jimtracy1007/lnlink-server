const { callRegiste } = require("../core/lndService.js");
const { executeWithRetry } = require("../../utils/executeWithRetry");
const dayjs = require("dayjs");

const Logger = require("../../log4js.js");
const { sleep } = require("../../utils/index.js");
const logger = new Logger("register");
const TASK_INTERVAL = 3 * 60 * 1000
const loopRegister = async (taskControl) => {
  try {
    while (taskControl.isRunningRPCActiveTasks) {
      logger.info(
        `->✅ Task Register node at ${dayjs().format("YYYY-MM-DD HH:mm:ss")} `
      );
      if (!taskControl.isRunningRPCActiveTasks) break;
      await callRegiste();
      await sleep(TASK_INTERVAL);
    }

  } catch (e) {
    logger.error(
      `-> Register error at ${dayjs().format("YYYY-MM-DD HH:mm:ss")},${e.message
      } `
    );
    await sleep(5000)
    loopRegister(taskControl);
  }

  // executeWithRetry(callRegiste, [], "register", 1, 3 * 60 * 1000, logger);
};
module.exports = loopRegister;
