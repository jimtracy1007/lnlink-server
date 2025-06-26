const { getConfig } = require("@business/common/getConfig.js")

const config = getConfig()
const { isTapdInitialized, getUniverseService } = require("@business/common/index")
const Logger = require("@business/utils/log4js")

const logger = new Logger("job")

async function addFederationServer() {
  try {
    const isInitialized = await isTapdInitialized()

    if (isInitialized) {
      logger.info(`Job addFederationServer start`)
      const universeService = getUniverseService()
      const listUniverses = await universeService.listFederationServers({})
      const isAdded = listUniverses?.servers?.find(
        item => item.host === config.LINK_UNISERVE_SERVER_HOST,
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
                host: config.LINK_UNISERVE_SERVER_HOST,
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
      logger.info(`Job addFederationServer start call syncUniverse, universe_host:${config.LINK_UNISERVE_SERVER_HOST}`)
      const syncUniverseRet = await universeService
        .syncUniverse({
          universe_host: config.LINK_UNISERVE_SERVER_HOST,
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

module.exports = addFederationServer
