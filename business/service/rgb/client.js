const { getConfig } = require("@business/common/getConfig")
const { RgbApiClient } = require("rgb-api-sdk")
const config = getConfig()
const rgbClient = new RgbApiClient({
  baseUrl: `http://127.0.0.1:${config.RGB_LISTENING_PORT}`,
})

module.exports = rgbClient
