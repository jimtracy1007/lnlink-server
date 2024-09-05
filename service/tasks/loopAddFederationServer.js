const fs = require("fs");
const {
  getConfigFilePath,
  getCacheMacaroon,
  sleep,
} = require("../../utils/index.js");
const {
  getLightningService,
  getUniverseService,
} = require("../common/index");
const dayjs = require("dayjs");
const Logger = require("../../log4js.js");
const logger = new Logger("default");
const TASK_INTERVAL = 5 * 60 * 1000
const addFederationServer = async () => {
  try {
    const { taprootMacaroon } = getCacheMacaroon();
    const { originTaprootMacaroonPath } = getConfigFilePath();
    const isTaprootEnable = fs.existsSync(originTaprootMacaroonPath);
    console.log("🚀 ~ addFederationServer ~ isTaprootEnable:", isTaprootEnable, !!taprootMacaroon);
    if (!taprootMacaroon || !isTaprootEnable) {
      logger.warn("Taproot macaroon is not initialized yet.");
      throw new Error("Taproot macaroon is not initialized yet");
    } else {
      logger.info(
        `-> Start loop loopAddFederationServer at ${dayjs().format(
          "YYYY-MM-DD HH:mm:ss"
        )} `
      );
      const universeService = getUniverseService();
      const listUniverses = await universeService.listFederationServers({});
      const isAdded = listUniverses?.servers?.find(
        (item) => item.host === process.env.UNISERVE_SERVER_HOST
      );
      if (isAdded) {
        logger.info(
          `✅ loopAddFederationServer~ isAddedFederationServer:${!!isAdded}`
        );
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
          });

        logger.info(
          `✅ loopAddFederationServer~ isAddedFederationServer:true`
        );
        return true;
      }
      // call syncUniverse
      console.log('------------------>call syncUniverse------------------>');
      const syncUniverseRet = await universeService
        .syncUniverse({
          universe_host: process.env.UNISERVE_SERVER_HOST,
          sync_mode: 1
        })
        .catch((err) => {
          logger.error(`syncUniverse err :${err.message}`);
        });
      logger.info(
        `✅ loopAddFederationServer~ syncUniverseRet:${syncUniverseRet?.synced_universes?.length}`
      );

    }
  } catch (e) {
    logger.error(`addFederationServer err : ${e.message}`);
  }
};
const loopAddFederationServer = async (taskControl) => {
  try {
    while (taskControl.isRunningServerActiveTasks) {
      logger.info(
        `-> ✅ Task loopAddFederationServer at ${dayjs().format("YYYY-MM-DD HH:mm:ss")} `
      );
      if (!taskControl.isRunningServerActiveTasks) break;

      await addFederationServer();
      await sleep(TASK_INTERVAL);
    }

  } catch (e) {
    logger.error(
      `-> -> Task loopAddFederationServer at ${dayjs().format("YYYY-MM-DD HH:mm:ss")},${e.message
      } `
    );
    await sleep(5000)
    loopAddFederationServer(taskControl);
  }
};
module.exports = loopAddFederationServer;
