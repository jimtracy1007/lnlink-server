const { getWalletService, getWalletState } = require("../../common/index.js")
const { sleep } = require("../../utils/index.js")
const linkCache = require("../../utils/linkCache.js")
const Logger = require("../../utils/log4js.js")

const logger = new Logger("job")
let isStateListener = false
async function listenerLndState() {
  try {
    const { walletStateService } = getWalletService()
    if (!isStateListener) {
      await getWalletState(false)
      const stateStream = walletStateService.subscribeState({})
      isStateListener = true
      stateStream.on("data", async (response) => {
        logger.info(`Job listenerLndState Received state event: ${response.state}`)
        linkCache.set("walletState", response.state)
      })
      stateStream.on("status", (status) => {
        logger.error(`State stream status--->${status}`)
      })
      stateStream.on("end", async () => {
        logger.info("Job listenerLndState State stream ended, attempting to restart...")
        await sleep(5000)
        listenerLndState()
      })
      stateStream.on("error", (error) => {
        logger.error(`Job listenerLndState State stream error:${error.message}`)
      })
    }
    else {
      logger.warn("Job listenerLndState skip reason: listenerLndState already running.")
    }
  }
  catch (e) {
    logger.warn(`Job listenerLndState subscribeState: ${e.message}`)
    isStateListener = false
    await sleep(5000)
    listenerLndState()
  }
}

module.exports = listenerLndState
