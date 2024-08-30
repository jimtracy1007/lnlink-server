const fs = require("fs");
const {
  getConfigFilePath,
  getCacheMacaroon,
  sleep,
} = require("../../utils/index.js");
const {
  getLightningService,
  getWalletState,
  getUniverseService,
} = require("../common/index");
const dayjs = require("dayjs");
const Logger = require("../../log4js.js");
const logger = new Logger("default");
const addFederationServer = async () => {
  try {
    const { taprootMacaroon } = getCacheMacaroon();
    const { originTaprootMacaroonPath } = getConfigFilePath();
    const isTaprootEnable = fs.existsSync(originTaprootMacaroonPath);
    console.log("🚀 ~ addFederationServer ~ isTaprootEnable:", isTaprootEnable);
    if (!taprootMacaroon || !isTaprootEnable) {
      logger.warn("Taproot macaroon is not initialized yet.");
      throw new Error("Taproot macaroon is not initialized yet");
    } else {
      logger.info(
        `-> Start loop loopAddFederationServer at ${dayjs().format(
          "YYYY-MM-DD HH:mm:ss"
        )} `
      );
      const walletState = await getWalletState();
      if (walletState === 4) {
        const universeService = getUniverseService();
        const listUniverses = await universeService.listFederationServers({});
        const isAdded = listUniverses?.servers?.find(
          (item) => item.host === process.env.UNISERVE_SERVER_HOST
        );
        if (isAdded) {
          logger.info(
            `✅ loopAddFederationServer~ isAddedFederationServer:${!!isAdded}`
          );
          return true;
        } else {
          const addFederationServerRet = await universeService
            .addFederationServer({
              servers: [
                {
                  host: process.env.UNISERVE_SERVER_HOST,
                },
              ],
            })
            .catch((err) => {
              logger.error(`addFederationServerRet err :${err.message}`);
              return false;
            });

          const retSycnUniverse = await syncUniverse({
            universe_host: process.env.UNISERVE_SERVER_HOST,
          }).catch((e) => {
            logger.error(`syncUniverse err : ${e.message}`);
            return false;
          });
          logger.info(
            `✅ loopAddFederationServer~ isAddedFederationServer:true`
          );
          return true;
        }
      }
    }
  } catch (e) {
    logger.error(`addFederationServer err : ${e.message}`);
    return false;
  }
};
const loopAddFederationServer = async () => {
  while (true) {
    await sleep(5 * 60 * 1000);
    const isAdded = await addFederationServer();
    if (isAdded) {
      break;
    }
  }
};
module.exports = loopAddFederationServer;
