const jobAddFederationJob = require("./addFederationServer")
const jobConnectPeer = require("./connectPeer")
const jobCheckInvoice = require("./lnd/checkInvoice")
const { listenerBakeTaprootEvent, listenerBakeLoopEvent } = require("./lnd/customEvent")

const listenerInvoice = require("./lnd/listenerInvoice")
const listenerLndState = require("./lnd/listenerLndState")
const jobRegister = require("./register")
const jobSendAtMessage = require("./sendAtMsg")
const startLitd = require("./startLitd")

async function startJobs() {
  const isStart = await startLitd()
  if (isStart) {
    listenerLndState()
    listenerBakeTaprootEvent()
    listenerBakeLoopEvent()
    listenerInvoice()
    jobCheckInvoice()
    jobAddFederationJob()
    jobConnectPeer()
    jobRegister()
    jobSendAtMessage()
  }
}
module.exports = startJobs
