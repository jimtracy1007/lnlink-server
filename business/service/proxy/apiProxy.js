const fs = require("node:fs")
const { writeLNDConfig, getLNDConfigJson } = require("@business/common")

const {
  getConfigFilePath,
  getCacheMacaroon,
} = require("@business/utils/index")
// const linkEvent = require("@business/utils/linkEvent")

const {
  nip19,
  getPublicKey,
  generatePrivateKey,
} = require("nostr-tools")
const { getTerminalStatus } = require("../litdService.js")
const { getRGBStatus } = require("../rgb")

async function initOwner({
  owner,
  linkName,
  settings,
}) {
  if (!owner) {
    throw new Error(`ownerNostrAddr is null`)
  }
  if (!/^npub[a-z0-9]{59,}$/.test(owner)) {
    throw new Error("owner nostr address format error")
  }
  const lndConfig = getLNDConfigJson()
  if (lndConfig.wrappersk && lndConfig.owner) {
    const data = {
      ...lndConfig,
      owner,
      linkName,
      settings,
    }
    writeLNDConfig(data)
  }
  else {
    const sk = generatePrivateKey()
    const pubkey = nip19.npubEncode(getPublicKey(sk))
    const data = {
      owner,
      linkName,
      wrappersk: sk,
      nodeAddr: pubkey,
      settings,
      isWalletInitialized: false,
    }
    writeLNDConfig(data)
  }

  const ret = getLNDConfigJson()
  // if (ret.owner) {
  //   linkEvent.emit("listenNostrEvent")
  //   linkEvent.emit("initAccount")
  // }
  return ret
}

async function getInfo() {
  const { lndConfigFilePath } = getConfigFilePath()
  const { isInitOwner } = getCacheMacaroon()
  if (!isInitOwner) {
    throw new Error("Please init the wallet or init owner first")
  }

  const lndConfig = JSON.parse(fs.readFileSync(lndConfigFilePath, "utf8"))
  const {
    linkName,
    owner,
    nodeAddr,
    relayUri,
    settings,
    isWalletInitialized,
  } = lndConfig

  const linkStatus = []
  const retTerminalStatus = await getTerminalStatus()
  console.log("🚀 ~ getInfo ~ retTerminalStatus:", retTerminalStatus)
  const retRGBStatus = await getRGBStatus()
  const combineStatus = [...new Set([...retRGBStatus, ...retTerminalStatus])]
  linkStatus.push(...combineStatus)
  return {
    linkName,
    owner,
    nodeAddr,
    relayUri,
    settings,
    linkStatus,
    isWalletInitialized,
  }
}

module.exports = {

  initOwner,
  getInfo,

}
