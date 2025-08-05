const { getConfig } = require("@business/common/getConfig")
const { RgbApiClient } = require("rgb-api-sdk")
const rgbClient = new RgbApiClient({
  baseUrl: `http://127.0.0.1:${getConfig().RGB_LISTENING_PORT}`,
})

module.exports = rgbClient
