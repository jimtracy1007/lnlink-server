const { RgbApiClient } = require("rgb-api-sdk")

const rgbClient = new RgbApiClient({
  baseUrl: "http://127.0.0.1:3001",
})

module.exports = rgbClient
