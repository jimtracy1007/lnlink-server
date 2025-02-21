const { setCacheMacaroon } = require("../../utils/index")
const wrapperEvent = require("../../utils/wrapperEvent")
const { getLNDConfigJson } = require("../common/index")
const { listenerEvent: listenerNostrEvent } = require("../core/wrapperService")
const initWrapperDb = require("../db/initWrapperDb")
const { startTasks } = require("./checkStartTasks")
const {
  listenerBakeTaprootEvent,
  listenerBakeLoopEvent,
} = require("./initCustomEvent")

const listenerLndState = require("./listenerLndState")
const loopRegister = require("./loopRegister")
const onGlobalErr = require("./onGlobalErr")

function logConfigInfo() {
  let lndConfig = null
  try {
    lndConfig = getLNDConfigJson()
  }
  catch (e) {
    console.log("getLNDConfigJson error:", e.message)
  }
  const CONFIG = {
    NOSTR_RELAY_URI: process.env.NOSTR_RELAY_URI,
    NETWORK: process.env.NETWORK,
    GRPC_HOST: process.env.GRPC_HOST,
    SERVICENAME: process.env.SERVICENAME,
    REMOTE_NODE: process.env.NOSTR_NODE_NPUBKEY,
    OWNER: lndConfig?.owner,
    NODE_ADDR: lndConfig?.nodeAddr,
  }
  console.log("LN_CONFIG:", CONFIG)
}
function globalInit() {
  if (process.env.CUR_ENV === "local") {
    setCacheMacaroon("12345678")
  }
  logConfigInfo()
  initWrapperDb()
  listenerNostrEvent()
  listenerLndState()
  listenerBakeLoopEvent()
  listenerBakeTaprootEvent()
  startTasks()
  onGlobalErr()
}
module.exports = globalInit
