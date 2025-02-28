const { getWalletService } = require("../../common/index.js")
const { sleep } = require("../../utils/index.js")
const Logger = require("../../utils/log4js.js")
const wrapperCache = require("../../utils/wrapperCache.js")

const logger = new Logger("job")
async function listenerLndState() {
  const { walletStateService } = getWalletService()
  try {
    const stateStream = walletStateService.subscribeState({})
    stateStream.on("data", async (response) => {
      logger.info(`Job listenerLndState Received state event: ${response.state}`)
      wrapperCache.set("walletState", response.state)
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
      logger.error(`Job listenerLndState State stream error--->${error.message}`)
    })

    return stateStream
  }
  catch (e) {
    logger.error(`Job listenerLndState subscribeState error--->${e.message}`)
    await sleep(5000)
    listenerLndState()
  }
}

module.exports = listenerLndState
