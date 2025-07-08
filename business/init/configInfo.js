const { getConfig } = require("@business/common/getConfig.js")
const { getLNDConfigJson } = require("../common/index.js")
const Logger = require("../utils/log4js.js")

const logger = new Logger("init")
function logConfigInfo() {
  let lndConfig = {}
  try {
    lndConfig = getLNDConfigJson()
  }
  catch (e) {
    logger.warn(`logConfigInfo: ${e.message}`)
  }
  const CONFIG = {
    ...getConfig(),
    ...lndConfig,
  }
  console.log("logConfigInfo ~ config:", CONFIG)
}
module.exports = logConfigInfo
