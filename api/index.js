const express = require("express")

const router = express.Router()
const { sendMsgToAgent } = require("@business/service/aiService")
const { init, initOwner, initWallet, getInfo, register, initOwnerNostrAddr } = require("@business/service/proxy/apiProxy.js")
const {
  sendResponse,
} = require("@business/utils/index")

// router.post("/initLink", async (req, res) => {
//   const { includeTor = false } = req.body
//   try {
//     const ret = await startTerminal(includeTor)
//     sendResponse(res, 200, "Init terminal success", ret)
//   }
//   catch (e) {
//     sendResponse(res, 500, e.message, null)
//   }
// })

// router.get("/status", async (_, res) => {
//   try {
//     const ret = await status()
//     sendResponse(res, 200, "success", ret)
//   }
//   catch (e) {
//     sendResponse(res, 500, e.message, null)
//   }
// })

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
      isWalletInitialized,
      linkStatus,
    } = await getInfo()

    const linkStatusObj = {}
    linkStatus.forEach((item) => {
      linkStatusObj[item.service_name] = item.status
    })
    const LNFI_NODE_SITE_URL = process.env.LNFI_NODE_SITE_URL
    sendResponse(res, 200, "success", {
      username,
      owner,
      nodeAddr,
      relayUri,
      registe,
      registeRobot,
      isWalletInitialized,
      ...linkStatusObj,
      manageUrl: `${LNFI_NODE_SITE_URL}?owner=${owner}&npub=${nodeAddr}`,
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
    console.log("🚀 ~ router.post ~ ret:", ret)
    sendResponse(res, 200, "success", ret)
  }
  catch (e) {
    console.log("🚀 ~ router.post ~ e:", e.message)
    sendResponse(res, 500, e.message, null)
  }
})
module.exports = router
