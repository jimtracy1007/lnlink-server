const fs = require("node:fs")
const path = require("node:path")
const appRoot = require("app-root-path")
const DEFAULT_ENV = require("../../config.default.js")
const linkCache = require("../utils/linkCache")
function isRemoteUrl(url) {
  return url.startsWith("http") || url.startsWith("https")
}
function isJsonString(str) {
  try {
    JSON.parse(str)
    return true
  }
  // eslint-disable-next-line unused-imports/no-unused-vars
  catch (e) {
    return false
  }
}
function getDefaultConfig() {
  const defaultConfig = DEFAULT_ENV
  // defaultConfig. = `localhost:${defaultConfig.LND_RPC_PORT}`
  return defaultConfig
}
async function getSettingFileData(pathOrSettingJson) {
  if (!pathOrSettingJson) {
    return {}
  }
  let settingFileData = Object.create({})
  if (isJsonString(pathOrSettingJson)) {
    settingFileData = JSON.parse(pathOrSettingJson)
  }
  if (isRemoteUrl(pathOrSettingJson)) {
    const response = await fetch(pathOrSettingJson)
    const data = await response.json()
    if (data.code === 0 && data.data && Object.keys(data.data).length > 0) {
      settingFileData = data.data
    }
    return null
  }
  settingFileData = JSON.parse(fs.readFileSync(pathOrSettingJson, "utf-8"))
  if (settingFileData) {
    const {
      bitcoindIndex,
      bitcoindPass,
      bitcoindRpcHost,
      bitcoindRpcPort,
      bitcoindUser,
      bitcoindZmqBlock,
      bitcoindZmqRawTx,
      network,
      nostrRelays,
      officialLndPeer,
      officialLndPeerHost,
      officialNostrPubKey,
      officialRgbPeer,
      officialRgbPeerHost,
      officialUniverseServer,
      priceOracle,
      rgbProxy,
    } = settingFileData

    const litdRgbConfig = {
      LINK_NETWORK: network,
      LINK_NOSTR_NODE_HOST: officialLndPeerHost,
      LINK_NOSTR_NODE_NPUBKEY: officialLndPeer,
      LINK_UNIVERSE_HOST: officialUniverseServer,
      LINK_ORACLE_SERVER_HOST: `${priceOracle}:443`,
      LINK_NOSTR_RELAY_URI: nostrRelays,
      LINK_NOSTR_NPUBKEY: officialNostrPubKey,

      RGB_BITCOIND_RPCHOST: `${bitcoindRpcHost}:${bitcoindRpcPort}`,
      RGB_BITCOIND_RPCUSER: bitcoindUser,
      RGB_BITCOIND_RPCPASS: bitcoindPass,
      RGB_ELECTRS_HOST: bitcoindIndex,
      RGB_PROXY_ENDPOINT: rgbProxy,
      RGB_REMOTE_NODE_PUBKEY: officialRgbPeer,
      RGB_REMOTE_NODE_HOST: officialRgbPeerHost,

      BITCOIND_RPCHOST: `${bitcoindRpcHost}:${bitcoindRpcPort}`,
      BITCOIND_RPCUSER: bitcoindUser,
      BITCOIND_RPCPASS: bitcoindPass,
      BITCOIND_ZMQBLOCK: bitcoindZmqBlock,
      BITCOIND_ZMQRAWTX: bitcoindZmqRawTx,
      LINK_SETTED: true,
    }
    return litdRgbConfig
  }
  return settingFileData
}
async function getLnlinkConfigByLinkDataPath(linkDataPath) {
  const linkConfigPath = linkDataPath ? `${linkDataPath}/link/linkConfig.json` : "/root/.link/linkConfig.json"
  if (fs.existsSync(linkConfigPath)) {
    const linkConfig = JSON.parse(fs.readFileSync(linkConfigPath, "utf-8"))
    const {
      owner,
      linkName,
      nodeAddr,
      settings,
    } = linkConfig
    const ret = {
      LINK_OWNER: owner,
      LINK_NAME: linkName,
      LINK_NODE_ADDR: nodeAddr,
    }
    const litdRgbConfig = await getSettingFileData(settings)
    return {
      ...ret,
      ...litdRgbConfig,
    }
  }
  return {}
}
function isLinkSetted(config) {
  const {
    LINK_NETWORK,
    LINK_NOSTR_NODE_HOST,
    LINK_NOSTR_NODE_NPUBKEY,
    LINK_UNIVERSE_HOST,
    LINK_ORACLE_SERVER_HOST,
    LINK_NOSTR_RELAY_URI,
    LINK_NOSTR_NPUBKEY,
    RGB_BITCOIND_RPCHOST,
    RGB_BITCOIND_RPCUSER,
    RGB_BITCOIND_RPCPASS,
    RGB_ELECTRS_HOST,
    RGB_PROXY_ENDPOINT,
    RGB_REMOTE_NODE_PUBKEY,
    RGB_REMOTE_NODE_HOST,
    BITCOIND_RPCHOST,
    BITCOIND_RPCUSER,
    BITCOIND_RPCPASS,
    BITCOIND_ZMQBLOCK,
    BITCOIND_ZMQRAWTX,
  } = config
  const litdRgbConfig = {
    LINK_NETWORK,
    LINK_NOSTR_NODE_HOST,
    LINK_NOSTR_NODE_NPUBKEY,
    LINK_UNIVERSE_HOST,
    LINK_ORACLE_SERVER_HOST,
    LINK_NOSTR_RELAY_URI,
    LINK_NOSTR_NPUBKEY,
    RGB_BITCOIND_RPCHOST,
    RGB_BITCOIND_RPCUSER,
    RGB_BITCOIND_RPCPASS,
    RGB_ELECTRS_HOST,
    RGB_PROXY_ENDPOINT,
    RGB_REMOTE_NODE_PUBKEY,
    RGB_REMOTE_NODE_HOST,
    BITCOIND_RPCHOST,
    BITCOIND_RPCUSER,
    BITCOIND_RPCPASS,
    BITCOIND_ZMQBLOCK,
    BITCOIND_ZMQRAWTX,
  }
  for (const key in litdRgbConfig) {
    if (!litdRgbConfig[key]) {
      console.error(`${key} is not set`)
      return false
    }
  }
  return true
}
function getProcessConfig() {
  const ENV_KEYS = [
    "CUR_ENV",
    "LINK_DATA_PATH",
    "LINK_NAME",
    "LINK_NODE_ADDR",
    "LINK_OWNER",
    "LINK_NETWORK",
    "LINK_FLASH_SITE_BASE_URL",
    "LINK_LNFI_NODE_SITE_URL",
    "SETTING_FILE_PATH",
    "LND_RPC_PORT",
    "LND_PEER_LISTEN_PORT",
    "RGB_LISTENING_PORT",
    "RGB_LDK_PEER_LISTENING_PORT",
    "LINK_HTTP_PORT",
    "LINK_DEBUG",
    "ENABLE_TOR",
    "LINK_NOSTR_NODE_HOST",
    "LINK_NOSTR_NODE_NPUBKEY",
    "LINK_UNIVERSE_HOST",
    "LINK_ORACLE_SERVER_HOST",
    "LINK_NOSTR_RELAY_URI",
    "LINK_NOSTR_NPUBKEY",
    "RGB_BITCOIND_RPCHOST",
    "RGB_BITCOIND_RPCUSER",
    "RGB_BITCOIND_RPCPASS",
    "RGB_ELECTRS_HOST",
    "RGB_PROXY_ENDPOINT",
    "RGB_REMOTE_NODE_PUBKEY",
    "RGB_REMOTE_NODE_HOST",
    "BITCOIND_RPCHOST",
    "BITCOIND_RPCUSER",
    "BITCOIND_RPCPASS",
    "BITCOIND_ZMQBLOCK",
    "BITCOIND_ZMQRAWTX",
    "IS_LOCAL_ENV",
  ]
  const processConfig = {}
  ENV_KEYS.forEach((key) => {
    if (process.env[key] !== undefined) {
      processConfig[key] = process.env[key]
    }
  })
  if (processConfig.LINK_NOSTR_RELAY_URI && typeof processConfig.LINK_NOSTR_RELAY_URI === "string") {
    processConfig.LINK_NOSTR_RELAY_URI = processConfig.LINK_NOSTR_RELAY_URI.split(",")
  }
  processConfig.IS_LOCAL_ENV = processConfig.IS_LOCAL_ENV === "true"

  return processConfig
}

async function initConfig() {
  const defaultConfig = getDefaultConfig()
  const SETTING_FILE_PATH = defaultConfig.SETTING_FILE_PATH
  const settingFileData = await getSettingFileData(SETTING_FILE_PATH)
  const lnlinkConfig = await getLnlinkConfigByLinkDataPath(defaultConfig.LINK_DATA_PATH)
  const processConfig = getProcessConfig()
  const combinedConfig = {
    ...defaultConfig,
    ...settingFileData,
    ...lnlinkConfig,
    ...processConfig,
  }
  combinedConfig.LINK_SETTED = isLinkSetted(combinedConfig)
  combinedConfig.LINK_GRPC_HOST = `localhost:${combinedConfig.LND_RPC_PORT}`
  combinedConfig.ENABLE_TOR = combinedConfig.ENABLE_TOR === "true" || combinedConfig.ENABLE_TOR === true
  linkCache.set("config", combinedConfig)
  if (combinedConfig.LINK_DATA_PATH.startsWith("./")) {
    combinedConfig.LINK_DATA_PATH = path.join(appRoot.path, combinedConfig.LINK_DATA_PATH)
    if (!combinedConfig.LINK_DATA_PATH.includes(combinedConfig.LINK_NAME)) {
      combinedConfig.LINK_DATA_PATH = path.join(combinedConfig.LINK_DATA_PATH, combinedConfig.LINK_NAME)
    }
  }
  return combinedConfig
}

function getConfig() {
  try {
    return linkCache.get("config") || {}
  }
  catch (error) {
    console.error("getConfig error", error)
    return DEFAULT_ENV
  }
}

module.exports = {
  getConfig,
  initConfig,
}
