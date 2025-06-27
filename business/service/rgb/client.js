const { getConfig } = require("@business/common/getConfig.js")
const { RgbApiClient } = require("rgb-api-sdk")
const config = getConfig()
const rgbClient = new RgbApiClient({
  baseUrl: config.ELECTRON_RUN ? "http://127.0.0.1:3001" : "http://localhost:3001",
})

module.exports = rgbClient
