const dayjs = require("dayjs")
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
        logger.info(
          `Start Job registerLnd at ${dayjs().format(
            "YYYY-MM-DD HH:mm:ss",
          )} `,
        )
        await registerLnd()
      }
      else {
        logger.warn("Skipping job registerLnd reason: LND not initialized yet.")
      }
    }
    catch (error) {
      logger.error(`Executing job registerLnd error: ${error.message}`)
    }
  })
}
module.exports = jobRegister
