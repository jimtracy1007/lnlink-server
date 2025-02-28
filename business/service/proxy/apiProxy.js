const fs = require("node:fs")
const { writeLNDConfig, getLNDConfigJson } = require("@business/common")
const {
  getConfigFilePath,
  getCacheMacaroon,
} = require("@business/utils/index")
const { REISTE_ROBOT_ADDR } = require("@constants/index")
const { listenerNostrEvent } = require("@nostr/listenerNostrEvent")
const { setProfile } = require("@nostr/nostrPool.js")

const { nip19, getPublicKey, generatePrivateKey } = require("nostr-tools")
const {
  registerNode,
  nstInitWallet,
} = require("../lndService.js")

async function init(username, password, owner, officialAddr) {
  const passwordToStr = password?.toString()
  try {
    if (!username || !password || !owner) {
      throw new Error("username, password, or owner is null.")
    }
    if (passwordToStr && passwordToStr.length < 8) {
      throw new Error("Password length must be at least 8 characters")
    }
    if (!username?.trim() || !passwordToStr || !owner?.trim()) {
      throw new Error("username or password or owner is required")
    }
    if (!/^npub[a-z0-9]{59,}$/.test(owner)) {
      throw new Error("owner format error")
    }
    const { isInitOwner, isMacaroonDecrypted } = getCacheMacaroon()

    if (isInitOwner && isMacaroonDecrypted) {
      throw new Error("You have already initialized")
    }

    const sk = generatePrivateKey()

    const pubkey = nip19.npubEncode(getPublicKey(sk))
    const registeRobotAddr = officialAddr || REISTE_ROBOT_ADDR
    const data = {
      username,
      owner,
      nodeAddr: pubkey,
      wrappersk: sk,
      relayUri: process.env.NOSTR_RELAY_URI,
      officialAddr: registeRobotAddr,
      registe: false,
    }
    data.hasInitWallet = false

    writeLNDConfig(data)

    await nstInitWallet({
      origin_password: passwordToStr,
    })
    data.hasInitWallet = true

    writeLNDConfig(data)

    await setProfile({
      wrappersk: sk,
      name: username,
    }).catch((e) => {
      console.log(`setProfile error: ${e.message}`)
    })
    console.log("Init success,will register node async")
    registerNode()
    listenerNostrEvent()
    const ret = {
      username,
      owner,
      nodeAddr: pubkey,
      relayUri: process.env.NOSTR_RELAY_URI,
      registe: false,
      hasInitWallet: true,
    }
    return ret
  }
  catch (e) {
    throw new Error(e.message)
  }
}

async function initOwner(username, owner, officialAddr, nodeType, miningRate) {
  if (!username || !owner) {
    throw new Error(`username or owner is null`)
  }
  if (!/^npub[a-z0-9]{59,}$/.test(owner)) {
    throw new Error("owner format error")
  }
  const { lndConfigFilePath } = getConfigFilePath()
  if (fs.existsSync(lndConfigFilePath)) {
    throw new Error("You have already initialized")
  }
  const sk = generatePrivateKey()
  await setProfile({
    wrappersk: sk,
    name: username,
  }).catch((e) => {
    console.log(`setProfile error: ${e.message}`)
  })
  const pubkey = nip19.npubEncode(getPublicKey(sk))
  const registeRobotAddr = officialAddr || REISTE_ROBOT_ADDR
  const data = {
    username,
    owner,
    nodeAddr: pubkey,
    wrappersk: sk,
    relayUri: process.env.NOSTR_RELAY_URI,
    officialAddr: registeRobotAddr,
    registe: false,
    hasInitWallet: false,
    nodeType,
    miningRate,
  }
  writeLNDConfig(data)
  const ret = {
    username,
    owner,
    nodeAddr: pubkey,
    relayUri: process.env.NOSTR_RELAY_URI,
    officialAddr: registeRobotAddr,
    registe: false,
    hasInitWallet: false,
    nodeType,
    miningRate,
  }
  listenerNostrEvent()
  return ret
}

async function initWallet(password) {
  await nstInitWallet({ origin_password: password })
  const lndConfig = getLNDConfigJson()
  lndConfig.hasInitWallet = true
  writeLNDConfig(lndConfig)
}

async function getInfo() {
  const { lndConfigFilePath } = getConfigFilePath()
  const { isInitOwner } = getCacheMacaroon()
  if (!isInitOwner) {
    throw new Error("Please init the wallet or init owner first")
  }

  const lndConfig = JSON.parse(fs.readFileSync(lndConfigFilePath, "utf8"))
  const {
    username,
    owner,
    nodeAddr,
    relayUri,
    registe,
    registeRobot,
    hasInitWallet,
  } = lndConfig
  return {
    username,
    owner,
    nodeAddr,
    relayUri,
    registe,
    registeRobot,
    hasInitWallet,
  }
}

async function register() {
  const { isInitOwner, isMacaroonDecrypted } = getCacheMacaroon()
  const hasInit = isInitOwner && isMacaroonDecrypted
  if (!hasInit) {
    throw new Error("Please initialize the wallet first")
  }
  const ret = await registerNode()
  const lndConfig = getLNDConfigJson()
  lndConfig.registe = ret?.code === 0
  writeLNDConfig(lndConfig)
  return ret
}

module.exports = {
  init,
  initOwner,
  initWallet,
  getInfo,
  register,
}
