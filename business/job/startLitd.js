const { isExistLitd } = require("../common/index")
const { startTerminal } = require("../service/litdService")
const Logger = require("../utils/log4js")

const logger = new Logger("job")
async function startLitd() {
  try {
    const isExist = isExistLitd()
    console.log("🚀 ~ startLitd ~ isExist:", isExist)
    if (isExist) {
      const ret = await startTerminal(true)
      if (ret) {
        logger.info(`lnd job startLitd complete:${JSON.stringify(ret)}`)
      }
      return true
    }
    else {
      logger.warn(`litd is not exist, please init first.`)
      return false
    }
  }
  catch (e) {
    logger.error(`lnd job startLitd err--->${e.message}`)
  }
}
module.exports = startLitd
