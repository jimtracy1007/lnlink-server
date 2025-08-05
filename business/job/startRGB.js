const { startRGB: startRGBService } = require("../service/rgb")

const Logger = require("../utils/log4js")
const logger = new Logger("job")
const { getConfig } = require("../common/getConfig")
async function startRGB() {
  try {
    if (!getConfig().LINK_READY) {
      logger.info("lnd job startRGB not setted,skip.")
      return false
    }
    const ret = await startRGBService()
    logger.info(`lnd job startRGB complete:${JSON.stringify(ret)}`)
  }
  catch (e) {
    logger.error(`lnd job startRGB err--->${e.message}`)
  }
}
module.exports = startRGB
