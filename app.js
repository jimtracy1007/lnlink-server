const path = require("node:path")
const bodyParser = require("body-parser")
const cookieParser = require("cookie-parser")
const express = require("express")

const createError = require("http-errors")
const logger = require("morgan")
require("module-alias/register")
const lndRouter = require("./api/index.js")
const init = require("./business/init/index.js")

const app = express()

app.use(logger("dev"))
app.use(bodyParser.urlencoded({ extended: true }))
app.use(bodyParser.json())
app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.use(cookieParser())
app.use(express.static("public"))
const debug = require("debug")("lndWrapper:server")
const http = require("node:http")

app.get("/", (_, res) => {
  res.sendFile(path.join(__dirname, "public/index.html"))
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

const port = normalizePort(process.env.CUR_ENV === "local" ? process.env.PORT : "8090")

app.set("port", port)

const server = http.createServer(app)

function normalizePort(val) {
  const port = Number.parseInt(val, 10)

  if (Number.isNaN(port)) {
    // named pipe
    return val
  }

  if (port >= 0) {
    // port number
    return port
  }

  return false
}
function onError(error) {
  if (error.syscall !== "listen") {
    throw error
  }

  const bind = typeof port === "string"
    ? `Pipe ${port}`
    : `Port ${port}`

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
  const addr = server.address()
  const bind = typeof addr === "string"
    ? `pipe ${addr}`
    : `port ${addr.port}`
  debug(`Listening on ${bind}`)
  init()
}
server.listen(port)
server.on("error", onError)
server.on("listening", onListening)

process.on("SIGINT", () => {
  console.log("Received SIGINT. Press Control-D to exit.")
  process.exit()
})

process.on("SIGTERM", () => {
  console.log("Received SIGTERM. Shutting down gracefully.")
  process.exit()
})
