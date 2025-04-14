const { getConfig } = require("@business/common/getConfig.js")

const config = getConfig()
const linkEvent = require("@business/utils/linkEvent")
const initJobListener = require("../job/index")
const startLitd = require("../job/startLitd")
const { setCacheMacaroon } = require("../utils/index")
const logConfigInfo = require("./configInfo")
const initDb = require("./dbInit")
const initOwnerNostrAddr = require("./initNostrOwner")

async function init() {
  await initDb()
  logConfigInfo()
  await initOwnerNostrAddr()
  initJobListener()
  await startLitd()
  linkEvent.emit("listenNostrEvent")

  if (config.CUR_ENV === "local") {
    setCacheMacaroon("12345678")
  }
}
module.exports = init
