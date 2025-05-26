const path = require("node:path")
const DEFAULT_ENV = require("../../config.default.js")

let staticConfigCache = null
// console.log("process.env", process.env)
function getStaticConfig() {
  if (!staticConfigCache) {
    staticConfigCache = {
      ...DEFAULT_ENV,
      ...process.env,
      isLocalENV: process.env.CUR_ENV === "local",
    }
  }
  return staticConfigCache
}

function getConfig() {
  try {
    const staticConfig = getStaticConfig()
    const config = {
      ...staticConfig,
    }
    const LIT_DATA_PATH = path.isAbsolute(config.LIT_DATA_PATH)
      ? config.LIT_DATA_PATH
      : path.join(__dirname, config.LIT_DATA_PATH)
    config.LIT_DATA_PATH = LIT_DATA_PATH

    return config
  }
  catch (error) {
    console.error("getConfig error", error)
    return DEFAULT_ENV
  }
}

module.exports = {
  getConfig,
}
