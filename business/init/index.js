const { getConfig } = require("@business/common/getConfig.js")
const linkEvent = require("@business/utils/linkEvent")
const initJobListener = require("../job/index")
const startLitd = require("../job/startLitd")
const startRGB = require("../job/startRGB")
const { setCacheMacaroon } = require("../utils/index")
const initDb = require("./dbInit")
const initOwner = require("./initOwner")

async function init() {
  await initDb()
  initJobListener()
  await initOwner()
  await startLitd()
  await startRGB()
  linkEvent.emit("listenNostrEvent")

  if (getConfig().IS_LOCAL_ENV) {
    setCacheMacaroon("12345678")
  }
}
module.exports = init
