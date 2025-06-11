const { RgbApiClient } = require("rgb-api-sdk")

const rgbClient = new RgbApiClient({
  baseUrl: "http://localhost:3001",
})

module.exports = rgbClient
