const Logger = require("@business/utils/log4js.js")
const { listenerNostrEvent } = require("@nostr/listenerNostrEvent")
const { terminateableRetryExecute } = require("../../utils/executeWithRetry")
const linkEvent = require("../../utils/linkEvent")

const logger = new Logger("job")
const { initAccount } = require("@business/service/accountService.js")
const { bakeLoopMacaroon } = require("../../service/lndService.js")
const { bakeTaprootMacaroon } = require("../../service/tapdService.js")

function listenerBakeTaprootEvent() {
  if (linkEvent.listenerCount("bakeTaprMacaroon") > 0) {
    return
  }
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
  if (linkEvent.listenerCount("bakeLoopMacaroon") > 0) {
    return
  }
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
  if (linkEvent.listenerCount("startJobs") > 0) {
    linkEvent.removeAllListeners("startJobs")
  }
  linkEvent.on("startJobs", async () => {
    logger.info("Jobs start listener")
    callback()
  })
}
function listenerListenNostrEvent() {
  if (linkEvent.listenerCount("listenNostrEvent") > 0) {
    linkEvent.removeAllListeners("listenNostrEvent")
  }
  linkEvent.on("listenNostrEvent", async () => {
    logger.info("Job listenNostrEvent start listener")
    listenerNostrEvent()
  })
}
function listenerInitAccountEvent() {
  if (linkEvent.listenerCount("initAccount") > 0) {
    linkEvent.removeAllListeners("initAccount")
  }
  linkEvent.on("initAccount", async () => {
    logger.info("Job initAccount start listener")
    initAccount()
  })
}
module.exports = {
  listenerBakeTaprootEvent,
  listenerBakeLoopEvent,
  listenerStartLitdEvent,
  listenerListenNostrEvent,
  listenerInitAccountEvent,
}
