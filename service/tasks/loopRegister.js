const { callRegiste } = require("../core/lndService.js");
const { executeWithRetry } = require("../../utils/executeWithRetry");
const dayjs = require("dayjs");

const Logger = require("../../log4js.js");
const logger = new Logger("register");
// const resiter = async () => {
//     const registeRet = await callRegiste()
//     if (registeRet?.code !== 0) {
//         logger.warn(`Loop Register node warn--->${registeRet?.data},will retry after 3 min`)
//     } else {
//         logger.info(`✅ Loop Register node success---> will retry after 1 min`)

//     }
// }
const loopRegister = () => {
  logger.info(
    `-> Start loop register node at ${dayjs().format("YYYY-MM-DD HH:mm:ss")} `
  );
  executeWithRetry(callRegiste, [], "register", 1, 3 * 60 * 1000, logger);
};
module.exports = loopRegister;
