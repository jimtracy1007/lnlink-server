const cron = require("node-cron")
const { isLndRPCActive } = require("../common/index")
const { registerLnd } = require("../service/lndService")
const Logger = require("../utils/log4js")

const logger = new Logger("job")

function jobRegister() {
  cron.schedule("*/3 * * * *", async () => {
    try {
      const isRPCActive = await isLndRPCActive()

      if (isRPCActive) {
        logger.info("Job registerLnd processing...")
        await registerLnd()
      }
      else {
        logger.warn(`Job registerLnd isRPCActive: ${isRPCActive}`)
      }
    }
    catch (error) {
      logger.warn(`Job registerLnd schedule error: ${error.message}`)
    }
  })
}
module.exports = jobRegister
