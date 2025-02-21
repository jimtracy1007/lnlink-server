const axios = require("axios");

const baseURL = process.env.LNFI_NODE_API_BASE_URL
const request = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json;charset=utf-8",
  },
  timeout: 30000,
})

async function authValid({ npubAddress, code, action }) {
  return request.post(`/twitter/check`, { npubAddress, code, action, redirectUri: `${process.env.FLASH_SITE_BASE_URI}/flash-account` })
}

async function sendToTwitter({ npubAddress, tweetText }) {
  return request.post(`/twitter/tweets`, { npubAddress, tweetText: `${tweetText}` })
}

module.exports = {
  authValid,
  sendToTwitter,
}
