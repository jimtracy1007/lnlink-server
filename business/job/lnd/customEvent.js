const Logger = require("@business/utils/log4js.js")
const { terminateableRetryExecute } = require("../../utils/executeWithRetry")
const wrapperEvent = require("../../utils/wrapperEvent")

const logger = new Logger("job")
const { bakeLoopMacaroon } = require("../../service/lndService.js")
const { bakeTaprootMacaroon } = require("../../service/tapdService.js")

function listenerBakeTaprootEvent() {
  wrapperEvent.on("bakeTaprMacaroon", async (password) => {
    logger.info("Job bakeTaprMacaroon start listener")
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
    logger.info("Job bakeLoopMacaroon Start listener")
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
