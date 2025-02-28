const Logger = require("@business/utils/log4js.js")
const { terminateableRetryExecute } = require("../../utils/executeWithRetry")
const wrapperEvent = require("../../utils/wrapperEvent")

const logger = new Logger("job")
const { bakeLoopMacaroon } = require("../../service/lndService.js")
const { bakeTaprootMacaroon } = require("../../service/tapdService.js")

function listenerBakeTaprootEvent() {
  wrapperEvent.on("bakeTaprMacaroon", async (password) => {
    logger.info("Job Start listener BakeTaprootEvent")
    terminateableRetryExecute(
      bakeTaprootMacaroon,
      { origin_secret: password },
      "bakeTaproot",
      0,
      5000,
      logger,
    )
  })
}
function listenerBakeLoopEvent() {
  wrapperEvent.on("bakeLoopMacaroon", async (password) => {
    logger.info("Job Start listener BakeLoopEvent")
    terminateableRetryExecute(
      bakeLoopMacaroon,
      { origin_secret: password },
      "bakeLoopMacaroon",
      0,
      5000,
      logger,
    )
  })
}
module.exports = { listenerBakeTaprootEvent, listenerBakeLoopEvent }
