const express = require("express")

const router = express.Router()
const { getConfig } = require("@business/common/getConfig.js")

const config = getConfig()
const { sendMsgToAgent } = require("@business/service/aiService")
const { getInfo, initOwnerNostrAddr } = require("@business/service/proxy/apiProxy.js")
const { startRGB } = require("@business/service/rgbService")
const {
  sendResponse,
} = require("@business/utils/index")

router.post("/initOwnerNostrAddr", async (req, res) => {
  try {
    const { owner } = req?.body
    const ret = await initOwnerNostrAddr(owner)
    sendResponse(res, 200, "owner address init success", ret)
  }
  catch (e) {
    sendResponse(res, 500, e.message, null)
  }
})
router.get("/info", async (_, res) => {
  try {
    const {
      username,
      owner,
      nodeAddr,
      relayUri,
      registe,
      registeRobot,
      isWalletInitialized,
      linkStatus,
    } = await getInfo()

    const linkStatusObj = {}
    linkStatus.forEach((item) => {
      linkStatusObj[item.service_name] = item.status
    })
    const { LINK_LNFI_NODE_SITE_URL } = config
    sendResponse(res, 200, "success", {
      username,
      owner,
      nodeAddr,
      relayUri,
      registe,
      registeRobot,
      isWalletInitialized,
      ...linkStatusObj,
      manageUrl: `${LINK_LNFI_NODE_SITE_URL.replace(/\/#\/|\/#|\/$/, "")}/#/?owner=${owner}&npub=${nodeAddr}`,
    })
  }
  catch (e) {
    sendResponse(res, 500, e.message, null)
  }
})
router.post("/ai", async (req, res) => {
  const { prompt } = req?.body
  try {
    const ret = await sendMsgToAgent({ message: prompt })
    sendResponse(res, 200, "success", ret)
  }
  catch (e) {
    sendResponse(res, 500, e.message, null)
  }
})
router.post("/startRGB", async (req, res) => {
  try {
    const { includeTor } = req.body
    const ret = await startRGB(includeTor)
    sendResponse(res, 200, "success", ret)
  }
  catch (e) {
    sendResponse(res, 500, e.message, null)
  }
})
module.exports = router
