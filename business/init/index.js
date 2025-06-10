const { getConfig } = require("@business/common/getConfig.js")
const linkEvent = require("@business/utils/linkEvent")
const initJobListener = require("../job/index")
const startLitd = require("../job/startLitd")
const startRGB = require("../job/startRGB")
const { setCacheMacaroon } = require("../utils/index")
const logConfigInfo = require("./configInfo")
const initDb = require("./dbInit")
const initOwner = require("./initOwner")

const config = getConfig()
async function init() {
  await initDb()
  initJobListener()
  await initOwner()
  logConfigInfo()
  await startLitd()
  await startRGB()
  linkEvent.emit("listenNostrEvent")

  if (config.CUR_ENV === "local") {
    setCacheMacaroon("12345678")
  }
}
module.exports = init
