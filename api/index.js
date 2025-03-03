const express = require("express")

const router = express.Router()
const { init, initOwner, initWallet, getInfo, register } = require("@business/service/proxy/apiProxy.js")

const {
  sendResponse,
} = require("@business/utils/index")

router.post("/init", async (req, res) => {
  const { username, password, owner, officialAddr } = req?.body
  try {
    const passwordToStr = password?.toString()
    const ret = await init(username, passwordToStr, owner, officialAddr)

    sendResponse(res, 200, "Init success", ret)
  }
  catch (e) {
    sendResponse(res, 500, e.message, null)
  }
})

router.post("/initOwner", async (req, res) => {
  try {
    const { username, owner, officialAddr, nodeType, miningRate } = req?.body
    const ret = await initOwner(username, owner, officialAddr, nodeType, miningRate)
    sendResponse(res, 200, "owner init success", ret)
  }
  catch (e) {
    sendResponse(res, 500, e.message, null)
  }
})

router.post("/initWallet", async (req, res) => {
  try {
    const { password } = req?.body
    await initWallet(password)
    sendResponse(res, 200, "Init wallet success", null)
  }
  catch (e) {
    sendResponse(res, 500, e.message, null)
  }
})
router.post("/register", async (_, res) => {
  try {
    const ret = await register()
    sendResponse(res, 200, "success", ret)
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
      hasInitWallet,
    } = await getInfo()
    sendResponse(res, 200, "success", {
      username,
      owner,
      nodeAddr,
      relayUri,
      registe,
      registeRobot,
      hasInitWallet,
    })
  }
  catch (e) {
    sendResponse(res, 500, e.message, null)
  }
})
module.exports = router
