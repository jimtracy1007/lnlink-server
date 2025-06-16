const Logger = require("@business/utils/log4js.js")

const linkEvent = require("../../utils/linkEvent")
const connectPeer = require("./connectPeer")
const RgbJobManager = require("./RgbJobManager")
const logger = new Logger("job")

const rgbJobManager = new RgbJobManager()

function listenerRgbStartEvent() {
  if (linkEvent.listenerCount("rgbStart") > 0) {
    linkEvent.removeAllListeners("rgbStart")
  }
  linkEvent.on("rgbStart", async () => {
    logger.info("Job rgbStart start listener")
    rgbJobManager.addCronTask("connectPeer", "*/3 * * * *", connectPeer)
  })
}
module.exports = {
  listenerRgbStartEvent,
}
