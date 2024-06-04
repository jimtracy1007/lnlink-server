const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const path = require('path')
const fs = require('fs')
const { nip19, getPublicKey, generateSecretKey } = require('nostr-tools')
const { sendResponse, getConfigFilePath, sleep } = require('../utils/index')
const { listenerEvent } = require('../service/core/wrapperService')
const { initWallet } = require('../service/core/lndService')
const { setProfile } = require('../utils/nostrPool')
const { registerNode, nstInitWallet } = require('../service/core/nostrAssetsService')
const { REISTE_ROBOT_ADDR } = require('../constants/index')
const initWrapperDb = require('../service/db/initWrapperDb')
const loopConnectPeer = require('../service/tasks/loopConnectPeer')
// const loopCheckFundingShimChannel = require('../service/tasks/loopCheckFundingShimChannel')
initWrapperDb();
listenerEvent();
loopConnectPeer();
// loopCheckFundingShimChannel();
const init = async function (username, password, wrapperOwner, registeRobot) {
  const passwordToStr = password?.toString()
  try {
    if (passwordToStr && passwordToStr.length < 8) {
      throw new Error('Password length must be at least 8 characters')
    }
    if (!username?.trim() || !passwordToStr || !wrapperOwner?.trim()) {
      throw new Error('username or password or wrapperOwner is required')
    }
    if (!/^npub[a-z0-9]{59,}$/.test(wrapperOwner)) {
      throw new Error('wrapperOwner format error')
    }
    const { lndConfigFilePath, macaroonPath } = getConfigFilePath()
    console.log("🚀 ~ init ~ lndConfigFilePath:", lndConfigFilePath)
    if (fs.existsSync(lndConfigFilePath) && fs.existsSync(macaroonPath)) {
      throw new Error('You have already initialized')
    }
    const skBuffer = generateSecretKey();
    const sk = Buffer.from(skBuffer).toString('hex')
    const pubkey = nip19.npubEncode(getPublicKey(sk));
    const registeRobotAddr = registeRobot || REISTE_ROBOT_ADDR;
    const data = {
      username,
      wrapperOwner: wrapperOwner,
      wrapperNostrAddr: pubkey,
      wrappersk: sk,
      relayUri: process.env.NOSTR_RELAY_URI,
      resiteRobot: registeRobotAddr,
      registe: false
    }
    data.hasInitWallet = false
    fs.writeFileSync(lndConfigFilePath, JSON.stringify(data, null, 2));
    await initWallet({
      wallet_password: passwordToStr
    })
    data.hasInitWallet = true

    fs.writeFileSync(lndConfigFilePath, JSON.stringify(data, null, 2));

    await setProfile({
      wrappersk: sk,
      name: username
    }).catch(e => {
      console.log(`setProfile error: ${e.message}`)
    })
    console.log('Init success,will register node async')
    registerNode();
    const ret = {
      username: username,
      wrapperOwner: wrapperOwner,
      wrapperNostrAddr: pubkey,
      relayUri: process.env.NOSTR_RELAY_URI,
      registe: false,
      hasInitWallet: true
    }
    return ret;
  } catch (e) {
    throw new Error(e.message)
  }
}

router.post('/init', async function (req, res) {
  const { username, password, wrapperOwner, registeRobot } = req?.body
  if (!username || !password || !wrapperOwner) {
    console.error('username, password, or wrapperOwner is null.')
    sendResponse(res, 500, 'Internal Server Error', null)
    return
  }
  const passwordToStr = password?.toString()
  try {
    const ret = await init(username, passwordToStr, wrapperOwner, registeRobot)
    listenerEvent();
    sendResponse(res, 200, 'Init success', ret)
  } catch (e) {
    console.error('Unhandled exception in lnd init:', e.message)
    sendResponse(res, 500, e.message, null)
  }
})
router.post('/initOwner', async function (req, res) {
  try {
    const { username, wrapperOwner, registeRobot } = req?.body
    if (!username || !wrapperOwner) {
      throw new Error(`username or wrapperOwner is null`)
    }
    if (!/^npub[a-z0-9]{59,}$/.test(wrapperOwner)) {
      throw new Error('wrapperOwner format error')
    }
    const { lndConfigFilePath } = getConfigFilePath()
    if (fs.existsSync(lndConfigFilePath)) {
      throw new Error('You have already initialized')
    }
    const skBuffer = generateSecretKey();
    const sk = Buffer.from(skBuffer).toString('hex')
    await setProfile({
      wrappersk: sk,
      name: username
    }).catch(e => {
      console.log(`setProfile error: ${e.message}`)
    })
    const pubkey = nip19.npubEncode(getPublicKey(sk));
    const registeRobotAddr = registeRobot || REISTE_ROBOT_ADDR;
    const data = {
      username,
      wrapperOwner: wrapperOwner,
      wrapperNostrAddr: pubkey,
      wrappersk: sk,
      relayUri: process.env.NOSTR_RELAY_URI,
      resiteRobot: registeRobotAddr,
      registe: false,
      hasInitWallet: false
    }
    const content = JSON.stringify(data, null, 2);
    fs.writeFileSync(lndConfigFilePath, content);

    const ret = {
      username: username,
      wrapperOwner: wrapperOwner,
      wrapperNostrAddr: pubkey,
      relayUri: process.env.NOSTR_RELAY_URI,
      registeRobot: registeRobotAddr,
      registe: false,
      hasInitWallet: false
    }
    listenerEvent();
    sendResponse(res, 200, 'owner init success', ret)
  } catch (e) {
    sendResponse(res, 500, e.message, null)
  }
})
router.post('/initWallet', async function (req, res) {
  try {
    const { lndConfigFilePath } = getConfigFilePath()
    const { password } = req?.body
    await nstInitWallet({ password })
    const lndConfig = JSON.parse(fs.readFileSync(lndConfigFilePath, 'utf8'))
    lndConfig.hasInitWallet = true
    fs.writeFileSync(lndConfigFilePath, JSON.stringify(lndConfig, null, 2));

    sendResponse(res, 200, 'Init wallet success', null)
  } catch (e) {
    sendResponse(res, 500, e.message, null)
  }
})
// api get info
router.get('/info', async function (req, res) {
  const { lndConfigFilePath, macaroonPath } = getConfigFilePath()
  const isInit = fs.existsSync(lndConfigFilePath)
  if (!isInit) {
    sendResponse(res, 500, 'Please init the wallet or init owner first', null)
    return
  }

  const lndConfig = JSON.parse(fs.readFileSync(lndConfigFilePath, 'utf8'))
  const { username, wrapperOwner, wrapperNostrAddr, relayUri, registe, registeRobot, hasInitWallet } = lndConfig
  sendResponse(res, 200, 'success', {
    username, wrapperOwner, wrapperNostrAddr, relayUri, registe, registeRobot, hasInitWallet
  })
})
router.post('/register', async (req, res) => {
  try {
    const { lndConfigFilePath, macaroonPath } = getConfigFilePath()
    const isInit = fs.existsSync(lndConfigFilePath) && fs.existsSync(macaroonPath)
    if (!isInit) {
      throw new Error('Please initialize the wallet first')
    }
    const ret = await registerNode();
    const lndConfig = JSON.parse(fs.readFileSync(lndConfigFilePath, 'utf8'))
    lndConfig.registe = ret?.code === 0
    fs.writeFileSync(lndConfigFilePath, JSON.stringify(lndConfig, null, 2))
    sendResponse(res, 200, 'success', ret)
  } catch (e) {
    sendResponse(res, 500, e.message, null)
  }
})

module.exports = router;
