const path = require("node:path")
const bodyParser = require("body-parser")
const cookieParser = require("cookie-parser")
const express = require("express")

const createError = require("http-errors")
const logger = require("morgan")
const lndRouter = require("./routes/lnd.js")

const app = express()

app.use(logger("dev"))
app.use(bodyParser.urlencoded({ extended: true }))
app.use(bodyParser.json())
app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.use(cookieParser())
app.use(express.static("public"))
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public/index.html"))
})
app.use("/api/lnd", lndRouter)

app.use((req, res, next) => {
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

module.exports = app
