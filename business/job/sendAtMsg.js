const { Buffer } = require("node:buffer")
const { execSendMessage } = require("@nostr/nostrPool")
const cron = require("node-cron")
const { nip19 } = require("nostr-tools")

const { isLndRPCActive, getLNDConfigJson } = require("../common/index")
const { getNSTNodeInfo } = require("../service/lndService")
const Logger = require("../utils/log4js")

const logger = new Logger("job")
async function sendAtMessage() {
  logger.info(`Job SendAtMessageToOfficial start`)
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
  logger.info(`Job SendAtMessageToOfficial result: success`)
}

function jobSendAtMessage() {
  cron.schedule("*/5 * * * *", async () => {
    try {
      const isRPCActive = await isLndRPCActive()

      if (isRPCActive) {
        logger.info("Job sendAtMessage result: LND Initialized.")
        await sendAtMessage()
      }
      else {
        logger.warn("Job sendAtMessage skip reason: LND not initialized yet.")
      }
    }
    catch (error) {
      logger.error(`Job sendAtMessage schedule error: ${error.message}`)
    }
  })
}
module.exports = jobSendAtMessage
