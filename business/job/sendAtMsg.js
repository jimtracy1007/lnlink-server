const { Buffer } = require("node:buffer")
const { execSendMessage } = require("@nostr/nostrPool")
const cron = require("node-cron")
const { nip19 } = require("nostr-tools")
const { isLndRPCActive, getLNDConfigJson } = require("../common/index")

const { getNSTNodeInfo } = require("../service/lndService")
const Logger = require("../utils/log4js")

const logger = new Logger("sendAtMsg")
async function sendAtMessage() {
  const nodeInfo = await getNSTNodeInfo()
  const lndConfig = getLNDConfigJson()
  const to = nip19.decode(lndConfig.officialAddr).data
  const sk = lndConfig.wrappersk
  const kind = 1
  const nodepubkey = nodeInfo?.pubkey
  const walletBalance = nodeInfo?.balance?.confirmed_balance || 0
  const openChannelList = nodeInfo?.channelList?.openChannelList || []
  const peers = nodeInfo?.peers?.map(item => item.pub_key) || []

  const preSendMsg = {
    nodepubkey,
    walletBalance,
    openChannelList,
    peers,
  }
  const message = ` ${Buffer.from(JSON.stringify(preSendMsg)).toString(
    "base64",
  )} \r\n #[0]`

  await execSendMessage({
    message,
    sendToNostrAddress: to,
    kind,
    robotPrivatekey: sk,
  })
  logger.info(`✅ Task SendAtMessageToOfficial success`)
}

function executeSendAtMessageJob() {
  cron.schedule("*/5 * * * *", async () => {
    try {
      const isRPCActive = await isLndRPCActive()

      if (isRPCActive) {
        logger.info("LND Initialized. Executing task send at message...")
        await sendAtMessage()
      }
      else {
        console.log("LND not initialized yet. Skipping task send at message...")
      }
    }
    catch (error) {
      console.error("Error checking LND initialization:", error)
    }
  })
}
module.exports = executeSendAtMessageJob
