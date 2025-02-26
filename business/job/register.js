const cron = require("node-cron")
const { isLndRPCActive } = require("../common/index")
const { registerLnd } = require("../service/lndService")
const Logger = require("../utils/log4js")

const logger = new Logger("register")

function executeRegisterJob() {
  cron.schedule("*/3 * * * *", async () => {
    try {
      const isRPCActive = await isLndRPCActive()

      if (isRPCActive) {
        logger.info("LND Initialized. Executing task register...")
        await registerLnd()
      }
      else {
        console.log("LND not initialized yet. Skipping task register...")
      }
    }
    catch (error) {
      console.error("Error checking LND initialization:", error)
    }
  })
}
module.exports = executeRegisterJob
