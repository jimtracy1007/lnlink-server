const { startRGB: startRGBService } = require("../service/rgbService")
const Logger = require("../utils/log4js")

const logger = new Logger("job")
async function startRGB() {
  try {
    await startRGBService()
  }
  catch (e) {
    logger.error(`lnd job startRGB err--->${e.message}`)
  }
}
module.exports = startRGB
