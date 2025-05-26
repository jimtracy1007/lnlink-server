const { getConfig } = require("@business/common/getConfig.js")

const axios = require("axios")

/**
 * Create aaxios instance for RGB-Lightning node API
 */
function createRgbAxiosInstance() {
  const config = getConfig()
  const baseURL = `http://localhost:${config.RGB_LISTENING_PORT}`

  const instance = axios.create({
    baseURL,
    timeout: 30000,
    headers: {
      "Content-Type": "application/json",
    },
  })

  instance.interceptors.request.use(
    (config) => {
      return config
    },
    (error) => {
      return Promise.reject(error)
    },
  )

  instance.interceptors.response.use(
    (response) => {
      return response.data
    },
    (error) => {
      if (error.response) {
        console.error("RGB API error:", error.response.status, error.response.data)
      }
      else if (error.request) {
        console.error("RGB API no response:", error.request)
      }
      else {
        console.error("RGB API request error:", error.message)
      }
      return Promise.reject(error)
    },
  )

  return instance
}

module.exports = createRgbAxiosInstance()
