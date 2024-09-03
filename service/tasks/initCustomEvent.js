const wrapperEvent = require("../../utils/wrapperEvent");
const { terminateableRetryExecute } = require("../../utils/executeWithRetry");
const Logger = require("../../log4js.js");
const logger = new Logger("default");
const { bakeTaprootMacaroon } = require("../core/tprService.js");
const { bakeLoopMacaroon } = require("../core/lndService.js");
const listenerBakeTaprootEvent = () => {
  wrapperEvent.on("bakeTaprMacaroon", async (password) => {
    logger.info("✅ Task Start listener BakeTaprootEvent");
    terminateableRetryExecute(
      bakeTaprootMacaroon,
      { origin_secret: password },
      "bakeTaproot",
      0,
      5000,
      logger
    );
  });
};
const listenerBakeLoopEvent = () => {
  wrapperEvent.on("bakeLoopMacaroon", async (password) => {
    logger.info("✅ Start listener BakeLoopEvent");
    terminateableRetryExecute(
      bakeLoopMacaroon,
      { origin_secret: password },
      "bakeLoopMacaroon",
      0,
      5000,
      logger
    );
  });
};
module.exports = { listenerBakeTaprootEvent, listenerBakeLoopEvent };
