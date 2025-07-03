const { getConfig } = require("../common/getConfig")
const { startTerminal } = require("../service/litdService")
const Logger = require("../utils/log4js")
const logger = new Logger("job")
async function startLitd() {
  try {
    const config = getConfig()
    if (!config.LINK_SETTED) {
      logger.info("lnd job startLitd not setted,skip.")
      return false
    }
    const ret = await startTerminal()
    if (ret) {
      logger.info(`lnd job startLitd complete:${JSON.stringify(ret)}`)
    }
    return true
  }
  catch (e) {
    logger.error(`lnd job startLitd err--->${e.message}`)
  }
}
module.exports = startLitd
