const { initConfig } = require("./business/common/getConfig")
async function main() {
  try {
    const config = await initConfig()
    console.log("config", config)
    const start = require("./app")
    start()
  }
  catch (error) {
    console.error("main error", error)
  }
  finally {
    process.on("SIGINT", () => {
      console.log("Received SIGINT. Press Control-D to exit.")
      process.exit()
    })

    process.on("SIGTERM", () => {
      console.log("Received SIGTERM. Shutting down gracefully.")
      process.exit()
    })
  }
}
main()
