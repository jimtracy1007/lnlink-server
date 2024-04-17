const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const path = require('path')
const fs = require('fs')
const { nip19, getPublicKey, generateSecretKey } = require('nostr-tools')
const { sendResponse, getConfigFilePath, sleep } = require('../utils/index')
const { onSubevent } = require('../service/nostr/nostrService')
const { initWallet } = require('../service/nostr/lndService')
const { setProfile } = require('../utils/nostrPool')
const { registerNode } = require('../service/nostr/nostrAssetsService')
const init = async function (username, password, wrapperOwner) {
  const passwordToStr = password?.toString()
  try {
    if (passwordToStr && passwordToStr.length < 8) {
      throw new Error('password length less than 8')
    }
    if (!username?.trim() || !passwordToStr || !wrapperOwner?.trim()) {
      throw new Error('username or password or wrapperOwner is required')
    }
    if (!/^npub[a-z0-9]{59,}$/.test(wrapperOwner)) {
      throw new Error('wrapperOwner format error')
    }
    const { lndConfigFilePath, macaroonPath } = getConfigFilePath()
    if (fs.existsSync(lndConfigFilePath) && fs.existsSync(macaroonPath)) {
      throw new Error('You have already initialized')
    }
    await initWallet({
      wallet_password: passwordToStr
    })
    const skBuffer = generateSecretKey();
    const sk = Buffer.from(skBuffer).toString('hex')
    await setProfile({
      wrappersk: sk,
      name: username
    }).catch(e => {
      console.log(`setProfile error: ${e.message}`)
    })
    const passwordMd5 = crypto.createHash('md5').update(passwordToStr).digest('hex')
    const pubkey = nip19.npubEncode(getPublicKey(sk));
    // registe
    console.log('start regite node to nostrassets')
    const data = {
      username,
      password: passwordMd5,
      wrapperOwner: wrapperOwner,
      wrapperNostrAddr: pubkey,
      wrappersk: sk,
      relayUri: process.env.NOSTR_RELAY_URI,
      registe: false
    }
    const content = JSON.stringify(data, null, 2);
    fs.writeFileSync(lndConfigFilePath, content);
    registerNode();
    /*  data.registe = retRegiste?.code === 0
     fs.writeFileSync(lndConfigFilePath, JSON.stringify(data, null, 2)); */
    // data.wrappernessk = nip19.nsecEncode(skBuffer);
    const ret = {
      username: username,
      wrapperOwner: wrapperOwner,
      wrapperNostrAddr: pubkey,
      relayUri: process.env.NOSTR_RELAY_URI,
      registe: retRegiste?.code === 0
    }
    return ret;
  } catch (e) {
    throw new Error(e.message)
  }
}
/* const autoInit = async function () {
  const isAuto = process.env.INIT_ACCOUNT;
  if (!!Number(isAuto)) {
    const username = process.env.USERNAME
    const password = process.env.PASSWORD
    const wrapperOwner = process.env.WRAPPER_OWNER
    if (username && password && wrapperOwner) {
      const passwordToStr = password?.toString()
      try {
        const ret = await init(username, passwordToStr, wrapperOwner)
        console.log(`Your wallet has been initialized successfully:${JSON.stringify(ret)}`)
      } catch (e) {
        console.error(`Failed to initialize the wallet:${e.message}`)
      } finally {
        onSubevent();
      }
    }
  } else {
    onSubevent();
  }
} */
//autoInit();
onSubevent();
router.post('/init', async function (req, res) {
  const { username, password, wrapperOwner } = req?.body
  if (!username || !password || !wrapperOwner) {
    console.error('username, password, or wrapperOwner is null.')
    sendResponse(res, 500, 'Internal Server Error', null)
    return
  }
  const passwordToStr = password?.toString()
  try {
    const ret = await init(username, passwordToStr, wrapperOwner)
    sendResponse(res, 200, 'Init success', ret)
  } catch (e) {
    console.error('Unhandled exception in lnd init:', e)
    sendResponse(res, 500, e.message, null)
  } finally {
    onSubevent();
  }
})
// api get info
router.get('/info', async function (req, res) {
  const { lndConfigFilePath } = getConfigFilePath()
  const isInit = fs.existsSync(lndConfigFilePath)
  if (!isInit) {
    sendResponse(res, 500, 'Please initialize the wallet first', null)
    return
  }

  const lndConfig = JSON.parse(fs.readFileSync(lndConfigFilePath, 'utf8'))
  const { username, wrapperOwner, wrapperNostrAddr, relayUri, registe } = lndConfig
  sendResponse(res, 200, 'success', {
    username, wrapperOwner, wrapperNostrAddr, relayUri, registe
  })
})
router.post('/register', async (req, res) => {
  try {
    const { lndConfigFilePath } = getConfigFilePath()
    const isInit = fs.existsSync(lndConfigFilePath)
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
