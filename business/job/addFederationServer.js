const cron = require("node-cron")
const { isTapdInitialized, getUniverseService } = require("../common/index")
const Logger = require("../utils/log4js")

const logger = new Logger("job")

async function addFederationServer() {
  try {
    const isInitialized = await isTapdInitialized()
    if (isInitialized) {
      logger.info(`Job addFederationServer start`)
      const universeService = getUniverseService()
      const listUniverses = await universeService.listFederationServers({})
      const isAdded = listUniverses?.servers?.find(
        item => item.host === process.env.UNISERVE_SERVER_HOST,
      )
      if (isAdded) {
        logger.info(
          `Job addFederationServer ret:${!!isAdded}`,
        )
      }
      else {
        await universeService
          .addFederationServer({
            servers: [
              {
                host: process.env.UNISERVE_SERVER_HOST,
              },
            ],
          })
          .catch((err) => {
            logger.error(`Job addFederationServer err :${err.message}`)
          })

        logger.info(
          `Job addFederationServer result:true`,
        )
      }
      logger.info("Job addFederationServer start call syncUniverse")
      const syncUniverseRet = await universeService
        .syncUniverse({
          universe_host: process.env.UNISERVE_SERVER_HOST,
          sync_mode: 1,
        })
        .catch((err) => {
          logger.error(`syncUniverse err :${err.message}`)
        })
      logger.info(
        `Job addFederationServer syncUniverse result:${syncUniverseRet?.synced_universes?.length}`,
      )
    }
  }
  catch (e) {
    logger.error(`Job addFederationServer err : ${e.message}`)
  }
}

function executeAddFederationJob() {
  cron.schedule("*/5 * * * *", async () => {
    try {
      const isInitialized = await isTapdInitialized()

      if (isInitialized) {
        logger.info("Job addFederationServer isInitialized")
        await addFederationServer()
      }
      else {
        logger.warn("Job addFederationServer skip reason: LND not initialized yet.")
      }
    }
    catch (error) {
      logger.warn(`Job addFederationServer schedule error: ${error.message}`)
    }
  })
}

module.exports = executeAddFederationJob
