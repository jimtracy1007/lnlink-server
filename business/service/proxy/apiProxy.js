const fs = require("node:fs")
const { writeLNDConfig, getLNDConfigJson } = require("@business/common")
const { getConfig } = require("@business/common/getConfig.js")

const config = getConfig()
const {
  getConfigFilePath,
  getCacheMacaroon,
} = require("@business/utils/index")
const linkEvent = require("@business/utils/linkEvent")

const { REISTE_ROBOT_ADDR } = require("@constants/index")
// const { listenerNostrEvent } = require("@nostr/listenerNostrEvent")
const { setProfile } = require("@nostr/nostrPool.js")
const { nip19, getPublicKey, generatePrivateKey } = require("nostr-tools")
const { getTerminalStatus } = require("../litdService.js")
// const { registerNode, nstInitWallet } = require("../lndService.js")
const { getRGBStatus } = require("../rgbService.js")

const { LINK_NOSTR_RELAY_URI } = config

// async function init(username, password, owner, officialAddr) {
//   const passwordToStr = password?.toString()
//   try {
//     if (!username || !password || !owner) {
//       throw new Error("username, password, or owner is null.")
//     }
//     if (passwordToStr && passwordToStr.length < 8) {
//       throw new Error("Password length must be at least 8 characters")
//     }
//     if (!username?.trim() || !passwordToStr || !owner?.trim()) {
//       throw new Error("username or password or owner is required")
//     }
//     if (!/^npub[a-z0-9]{59,}$/.test(owner)) {
//       throw new Error("owner format error")
//     }
//     const { isInitOwner, isMacaroonDecrypted } = getCacheMacaroon()

//     if (isInitOwner && isMacaroonDecrypted) {
//       throw new Error("You have already initialized")
//     }

//     const sk = generatePrivateKey()

//     const pubkey = nip19.npubEncode(getPublicKey(sk))
//     const registeRobotAddr = officialAddr || REISTE_ROBOT_ADDR
//     const data = {
//       username,
//       owner,
//       nodeAddr: pubkey,
//       wrappersk: sk,
//       relayUri: LINK_NOSTR_RELAY_URI,
//       officialAddr: registeRobotAddr,
//       registe: false,
//     }
//     data.isWalletInitialized = false

//     writeLNDConfig(data)

//     await nstInitWallet({
//       origin_password: passwordToStr,
//     })
//     data.isWalletInitialized = true

//     writeLNDConfig(data)

//     await setProfile({
//       wrappersk: sk,
//       name: username,
//     }).catch((e) => {
//       console.log(`setProfile error: ${e.message}`)
//     })
//     registerNode()
//     // listenerNostrEvent()
//     linkEvent.emit("listenNostrEvent")
//     const ret = {
//       username,
//       owner,
//       nodeAddr: pubkey,
//       relayUri: LINK_NOSTR_RELAY_URI,
//       registe: false,
//       isWalletInitialized: true,
//     }
//     return ret
//   }
//   catch (e) {
//     throw new Error(e.message)
//   }
// }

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
    relayUri: LINK_NOSTR_RELAY_URI,
    officialAddr: registeRobotAddr,
    registe: false,
    isWalletInitialized: false,
    nodeType,
    miningRate,
  }
  writeLNDConfig(data)
  const ret = {
    username,
    owner,
    nodeAddr: pubkey,
    relayUri: LINK_NOSTR_RELAY_URI,
    officialAddr: registeRobotAddr,
    registe: false,
    isWalletInitialized: false,
    nodeType,
    miningRate,
  }
  linkEvent.emit("listenNostrEvent")
  return ret
}

async function initOwnerNostrAddr(owner) {
  if (!owner) {
    throw new Error(`ownerNostrAddr is null`)
  }
  if (!/^npub[a-z0-9]{59,}$/.test(owner)) {
    throw new Error("owner nostr address format error")
  }
  const sk = generatePrivateKey()
  const pubkey = nip19.npubEncode(getPublicKey(sk))
  const data = {
    owner,
    wrappersk: sk,
    nodeAddr: pubkey,
    relayUri: LINK_NOSTR_RELAY_URI,
    registe: false,
    isWalletInitialized: false,
  }
  writeLNDConfig(data)
  const ret = getLNDConfigJson()
  if (ret.owner) {
    linkEvent.emit("listenNostrEvent")
    linkEvent.emit("initAccount")
  }
  return ret
}

// async function initWallet(password) {
//   await nstInitWallet({ origin_password: password })
//   const lndConfig = getLNDConfigJson()
//   lndConfig.isWalletInitialized = true
//   writeLNDConfig(lndConfig)
// }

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
    isWalletInitialized,
  } = lndConfig

  const linkStatus = []
  const retTerminalStatus = await getTerminalStatus()
  const retRGBStatus = await getRGBStatus()
  const combineStatus = [...new Set([...retTerminalStatus, ...retRGBStatus])]
  linkStatus.push(...combineStatus)
  return {
    username,
    owner,
    nodeAddr,
    relayUri,
    registe,
    registeRobot,
    isWalletInitialized,
    linkStatus,
  }
}

// async function register() {
//   const { isInitOwner, isMacaroonDecrypted } = getCacheMacaroon()
//   const hasInit = isInitOwner && isMacaroonDecrypted
//   if (!hasInit) {
//     throw new Error("Please initialize the wallet first")
//   }
//   const ret = await registerNode()
//   const lndConfig = getLNDConfigJson()
//   lndConfig.registe = ret?.code === 0
//   writeLNDConfig(lndConfig)
//   return ret
// }

module.exports = {
  // init,
  initOwner,
  // initWallet,
  getInfo,
  // register,
  initOwnerNostrAddr,
}
