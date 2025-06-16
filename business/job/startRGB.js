const { startRGB: startRGBService } = require("../service/rgb")
const linkEvent = require("../utils/linkEvent")
const Logger = require("../utils/log4js")
const logger = new Logger("job")
async function startRGB() {
  try {
    const ret = await startRGBService()
    if (ret.find(item => item.service_name === "rgb")?.status === "Running") {
      linkEvent.emit("rgbStart")
    }
    logger.info(`lnd job startRGB complete:${JSON.stringify(ret)}`)
  }
  catch (e) {
    logger.error(`lnd job startRGB err--->${e.message}`)
  }
}
module.exports = startRGB
