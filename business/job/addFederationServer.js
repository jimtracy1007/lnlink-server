const cron = require("node-cron")
const { isTapdInitialized, getUniverseService } = require("../common/index")
const Logger = require("../utils/log4js")

const logger = new Logger("addFederation")

async function addFederationServer() {
  try {
    const isInitialized = await isTapdInitialized()
    if (isInitialized) {
      logger.info(
        `-> Start loop loopAddFederationServer at ${dayjs().format(
          "YYYY-MM-DD HH:mm:ss",
        )} `,
      )
      const universeService = getUniverseService()
      const listUniverses = await universeService.listFederationServers({})
      const isAdded = listUniverses?.servers?.find(
        item => item.host === process.env.UNISERVE_SERVER_HOST,
      )
      if (isAdded) {
        logger.info(
          `✅ Job Add FederationServer~ isAddedFederationServer:${!!isAdded}`,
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
            logger.error(`addFederationServerRet err :${err.message}`)
          })

        logger.info(
          `✅ loopAddFederationServer~ isAddedFederationServer:true`,
        )
      }
      console.log("------------------>call syncUniverse------------------>")
      const syncUniverseRet = await universeService
        .syncUniverse({
          universe_host: process.env.UNISERVE_SERVER_HOST,
          sync_mode: 1,
        })
        .catch((err) => {
          logger.error(`syncUniverse err :${err.message}`)
        })
      logger.info(
        `✅ loopAddFederationServer~ syncUniverseRet:${syncUniverseRet?.synced_universes?.length}`,
      )
    }
  }
  catch (e) {
    logger.error(`addFederationServer err : ${e.message}`)
  }
}

function executeAddFederationJob() {
  cron.schedule("*/5 * * * *", async () => {
    try {
      const isInitialized = await isTapdInitialized()

      if (isInitialized) {
        console.log("LND Initialized. Executing task...")
        await addFederationServer()
      }
      else {
        console.log("LND not initialized yet. Skipping task...")
      }
    }
    catch (error) {
      console.error("Error checking LND initialization:", error)
    }
  })
}

module.exports = executeAddFederationJob
