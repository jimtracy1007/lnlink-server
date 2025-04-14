const { getConfig } = require("@business/common/getConfig.js")

const config = getConfig()
const { listenerNostrEvent } = require("@nostr/listenerNostrEvent")
const initJobListener = require("../job/index")
const startLitd = require("../job/startLitd")
const { setCacheMacaroon } = require("../utils/index")
const logConfigInfo = require("./configInfo")
const initDb = require("./dbInit")

async function init() {
  await initDb()
  logConfigInfo()
  initJobListener()
  await startLitd()
  listenerNostrEvent()

  if (config.CUR_ENV === "local") {
    setCacheMacaroon("12345678")
  }
}
module.exports = init
