const express = require("express")

const router = express.Router()
const { getConfig, initConfig } = require("@business/common/getConfig.js")
const { getInfo, initOwner } = require("@business/service/proxy/apiProxy.js")
const {
  sendResponse,
} = require("@business/utils/index")

const linkEvent = require("@business/utils/linkEvent")

// Health check endpoint
router.get("/health", async (_, res) => {
  try {
    // Simple health check - return server status
    const healthData = {
      status: "healthy",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      memory: process.memoryUsage(),
    }

    sendResponse(res, 200, "Server is healthy", healthData)
  }
  catch (e) {
    sendResponse(res, 500, "Server health check failed", { error: e.message })
  }
})

router.post("/initOwner", async (req, res) => {
  try {
    const {
      owner,
      linkName,
      settings,
    } = req?.body

    const ret = await initOwner({
      owner,
      linkName,
      settings,
    })
    await initConfig()
    linkEvent.emit("listenNostrEvent")
    linkEvent.emit("initAccount")
    sendResponse(res, 200, "owner address init success", ret)
  }
  catch (e) {
    sendResponse(res, 500, e.message, null)
  }
})
router.get("/info", async (_, res) => {
  try {
    const {
      linkName,
      owner,
      nodeAddr,
      relayUri,
      linkStatus,
      settings,
      isWalletInitialized,
    } = await getInfo()

    const linkStatusObj = {}
    linkStatus.forEach((item) => {
      linkStatusObj[item.service_name] = item.status
    })
    const { LINK_LNFI_NODE_SITE_URL, ELECTRON_RUN } = getConfig()
    const isAppRun = ELECTRON_RUN === "true" || ELECTRON_RUN === true
    sendResponse(res, 200, "success", {
      linkName,
      owner,
      nodeAddr,
      relayUri,
      ...linkStatusObj,
      manageUrl: `${LINK_LNFI_NODE_SITE_URL.replace(/\/#\/|\/#|\/$/, "")}/#/?owner=${owner}&npub=${nodeAddr}&is_app_run=${isAppRun}`,
      settings,
      isWalletInitialized,
    })
  }
  catch (e) {
    sendResponse(res, 500, e.message, null)
  }
})
module.exports = router
