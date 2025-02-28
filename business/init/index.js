const { listenerNostrEvent } = require("@nostr/listenerNostrEvent")
const startJobs = require("../job/index")
const logConfigInfo = require("./configInfo")
const initDb = require("./dbInit")

async function init() {
  await initDb()
  logConfigInfo()
  startJobs()
  listenerNostrEvent()
}
module.exports = init
