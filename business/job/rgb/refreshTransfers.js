const {
  getNodeState,
  refreshTransfers,
} = require("@business/service/rgb")
const Logger = require("@business/utils/log4js")
const { WALLET_STATE_CODE } = require("@constants/index")

const logger = new Logger("job")
async function callRefreshTransfers() {
  try {
    const nodeState = await getNodeState()
    if (nodeState.state !== WALLET_STATE_CODE.SERVER_ACTIVE) {
      return
    }
    await refreshTransfers({ skip_sync: false })
  }
  catch (error) {
    logger.error(`Job refreshTransfers error: ${error}`)
  }
}

module.exports = callRefreshTransfers
