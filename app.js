const path = require("node:path")

const bodyParser = require("body-parser")
const cookieParser = require("cookie-parser")
const express = require("express")
globalThis.crypto = require("node:crypto")
const createError = require("http-errors")
const logger = require("morgan")
require("module-alias/register")

const lndRouter = require("./api/index.js")
const { getConfig } = require("./business/common/getConfig.js")
const init = require("./business/init/index.js")
const debug = require("debug")("lndWrapper:server")
const http = require("node:http")

async function start() {
  const { LINK_HTTP_PORT } = getConfig()
  const app = express()

  app.use(logger("dev"))
  app.use(bodyParser.urlencoded({ extended: true }))
  app.use(bodyParser.json())
  app.use(express.json())
  app.use(express.urlencoded({ extended: false }))
  app.use(cookieParser())
  app.use(express.static("public"))

  app.get("/", (_, res) => {
    res.sendFile(path.join(__dirname, "public/initOwner.html"))
  })

  // Health check endpoint
  app.get("/api/health", (_, res) => {
    try {
      const healthData = {
        status: "healthy",
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        memory: process.memoryUsage(),
        port: LINK_HTTP_PORT,
      }

      res.status(200).json({
        code: 0,
        message: "Server is healthy",
        data: healthData,
      })
    }
    catch (e) {
      res.status(500).json({
        code: 500,
        message: "Server health check failed",
        data: { error: e.message },
      })
    }
  })

  app.use("/api/lnd", lndRouter)

  app.use((_req, _res, next) => {
    next(createError(404))
  })
  // error handler
  app.use((err, req, res) => {
  // set locals, only providing error in development
    res.locals.message = err.message
    res.locals.error = req.app.get("env") === "development" ? err : {}

    // render the error page
    res.status(err.status || 500)
    res.render("error")
  })

  app.set("port", LINK_HTTP_PORT)

  const server = http.createServer(app)

  function onError(error) {
    if (error.syscall !== "listen") {
      throw error
    }

    const bind
    = typeof LINK_HTTP_PORT === "string"
      ? `Pipe ${LINK_HTTP_PORT}`
      : `Port ${LINK_HTTP_PORT}`

    // handle specific listen errors with friendly messages
    switch (error.code) {
      case "EACCES":
        console.error(`${bind} requires elevated privileges`)
        break
      case "EADDRINUSE":
        console.error(`${bind} is already in use`)
        break
      default:
        throw error
    }
  }

  function onListening() {
    debug(`Listening on ${LINK_HTTP_PORT}`)
    init()
  }
  server.listen(LINK_HTTP_PORT)
  server.on("error", onError)
  server.on("listening", onListening)
}

module.exports = start
