const Logger = require("@business/utils/log4js.js")
const { terminateableRetryExecute } = require("../../utils/executeWithRetry")
const linkEvent = require("../../utils/linkEvent")

const logger = new Logger("job")
const { bakeLoopMacaroon } = require("../../service/lndService.js")
const { bakeTaprootMacaroon } = require("../../service/tapdService.js")

function listenerBakeTaprootEvent() {
  linkEvent.on("bakeTaprMacaroon", async (password) => {
    logger.info("Job bakeTaprMacaroon start listener")
    terminateableRetryExecute(
      bakeTaprootMacaroon,
      { origin_secret: password },
      "bakeTaproot",
      0,
      60 * 1000,
      logger,
    )
  })
}
function listenerBakeLoopEvent() {
  linkEvent.on("bakeLoopMacaroon", async (password) => {
    logger.info("Job bakeLoopMacaroon Start listener")
    terminateableRetryExecute(
      bakeLoopMacaroon,
      { origin_secret: password },
      "bakeLoopMacaroon",
      0,
      60 * 1000,
      logger,
    )
  })
}
function listenerStartLitdEvent(callback) {
  linkEvent.on("startLitd", async () => {
    logger.info("Job startLitd start listener")
    callback()
  })
}
module.exports = { listenerBakeTaprootEvent, listenerBakeLoopEvent, listenerStartLitdEvent }
