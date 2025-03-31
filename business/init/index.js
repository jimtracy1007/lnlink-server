const { listenerNostrEvent } = require("@nostr/listenerNostrEvent")
const startJobs = require("../job/index")
const startLitd = require("../job/startLitd")
const { setCacheMacaroon } = require("../utils/index")
const logConfigInfo = require("./configInfo")
const initDb = require("./dbInit")

async function init() {
  await initDb()
  logConfigInfo()
  startLitd()
  startJobs()
  listenerNostrEvent()
  if (process.env.CUR_ENV === "local") {
    setCacheMacaroon("12345678")
  }
}
module.exports = init
