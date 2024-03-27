const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const path = require('path')
const fs = require('fs')
const { nip19, getPublicKey, generateSecretKey } = require('nostr-tools')
const { sendResponse } = require('../utils/index')
const { onSubevent } = require('../service/nostr/nostrService')
const { initWallet } = require('../service/nostr/lndMethodMap')
const { setProfile } = require('../utils/nostrPool')
router.post('/init', async function (req, res) {
  const { username, password, ownerNostrAddr } = req.body
  const passwordToStr = password?.toString()
  try {
    if (passwordToStr && passwordToStr.length < 8) {
      throw new Error('password length less than 8')
    }
    if (!username?.trim() || !passwordToStr || !ownerNostrAddr?.trim()) {
      throw new Error('username or password or ownerNostrAddr is required')
    }
    if (!/^npub[a-z0-9]{59,}$/.test(ownerNostrAddr)) {
      throw new Error('ownerNostrAddr format error')
    }
    const lndConfigFilePath = path.join(__dirname, '../files/lndconfig.json')
    const macaroonPath = path.join(__dirname, '../files/admin.macaroon')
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
    //const passwordMd5 = crypto.createHash('md5').update(passwordToStr).digest('hex')
    const data = {
      username,
      password: passwordToStr,
      ownerNostrAddr
    }
    const pubkey = nip19.npubEncode(getPublicKey(sk));
    data.wrapperNostrAddr = pubkey
    data.wrappersk = sk
    data.wrappernessk = nip19.nsecEncode(skBuffer);
    data.relayUri = process.env.NOSTR_RELAY_URI;
    const content = JSON.stringify(data, null, 2);
    fs.writeFileSync(lndConfigFilePath, content);
    const readFileToJsonObj = JSON.parse(fs.readFileSync(lndConfigFilePath));
    sendResponse(res, 200, 'Init success', readFileToJsonObj)
    onSubevent();
  } catch (e) {
    sendResponse(res, 500, e.message, null)
  }
})
setTimeout(() => {
  onSubevent();
}, 1000)

module.exports = router;
