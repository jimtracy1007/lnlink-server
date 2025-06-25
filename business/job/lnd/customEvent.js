const Logger = require("@business/utils/log4js.js")
const { listenerNostrEvent } = require("@nostr/listenerNostrEvent")
const { terminateableRetryExecute, retryUntilSuccess } = require("../../utils/executeWithRetry")
const linkEvent = require("../../utils/linkEvent")

const logger = new Logger("job")
const { initAccount } = require("@business/service/accountService.js")
const { bakeLoopMacaroon } = require("../../service/lndService.js")
const { bakeTaprootMacaroon } = require("../../service/tapdService.js")
const linkCache = require("../../utils/linkCache")
const { isTaprMacaroonExist } = require("../../utils/macaroonUtils")
function listenerBakeTaprootEvent() {
  if (linkEvent.listenerCount("bakeTapdMacaroon") > 0) {
    linkEvent.removeAllListeners("bakeTapdMacaroon")
  }
  linkEvent.on("bakeTapdMacaroon", async () => {
    if (!isTaprMacaroonExist()) {
      logger.info("Job bakeTapdMacaroon start listener - will retry until server is in correct state")
      const password = linkCache.get("tempPassword")
      if (!password) {
        logger.error("No password found in linkCache")
        return
      }
      retryUntilSuccess(
        bakeTaprootMacaroon,
        [{ secret: password }],
        "bakeTaproot",
        10,
        3 * 1000,
        logger,
      ).then(
        () => logger.info("Successfully baked Taproot macaroon"),
        err => logger.error(`Failed to bake Taproot macaroon after all retries: ${err.message}`),
      )
    }
  })
}
function listenerBakeLoopEvent() {
  if (linkEvent.listenerCount("bakeLoopMacaroon") > 0) {
    linkEvent.removeAllListeners("bakeLoopMacaroon")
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
