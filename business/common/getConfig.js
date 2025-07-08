const { exec } = require("node:child_process")
const fs = require("node:fs")
const net = require("node:net")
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
  if (typeof pathOrSettingJson === "string" && isRemoteUrl(pathOrSettingJson)) {
    const response = await fetch(pathOrSettingJson)
    const data = await response.json()
    if (data.code === 0 && data.data && Object.keys(data.data).length > 0) {
      settingFileData = data.data
    }
  }
  else if (typeof pathOrSettingJson === "string" && fs.existsSync(pathOrSettingJson)) {
    settingFileData = JSON.parse(fs.readFileSync(pathOrSettingJson, "utf-8"))
  }
  else {
    settingFileData = pathOrSettingJson
  }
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
      LINK_READY: true,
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
      LINK_NAME: linkName || "link",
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

function isLinkParamsReady(config) {
  const {
    LINK_NETWORK,
    LINK_OWNER,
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
    LINK_OWNER,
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
      console.warn(`${key} is not set`)
      return false
    }
  }
  return true
}
function getProcessConfig() {
  const ENV_KEYS = [
    "CUR_ENV",
    "LINK_DATA_PATH",
    "ELECTRON_RUN",
    "BINARY_PATH",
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
  processConfig.IS_LOCAL_ENV = processConfig.IS_LOCAL_ENV === "true" || processConfig.IS_LOCAL_ENV === true

  return processConfig
}

// Check if a port is available
function isPortAvailable(port) {
  return new Promise((resolve) => {
    exec(`lsof -i :${port}`, (_error, stdout) => {
      if (stdout && stdout.trim()) {
        return resolve(false)
      }
      const server = net.createServer()

      server.on("error", (_err) => {
        resolve(false)
      })

      server.listen(port, "0.0.0.0", () => {
        server.close(() => {
          resolve(true)
        })
      })
    })
  })
}

// Find next available port based on port range rules
async function findAvailablePort(basePort) {
  const portRanges = {
    10009: [10009, 20009, 30009, 40009, 50009], // LND_RPC_PORT: 10009 -> 20009 -> 30009...
    9735: [9735, 9736, 9737, 9738, 9739, 9740], // LND_PEER_LISTEN_PORT: 9735 -> 9736...
    3001: [3001, 3002, 3003, 3004, 3005, 3006], // RGB_LISTENING_PORT: 3001 -> 3002...
    9736: [9736, 9737, 9738, 9739, 9740, 9741], // RGB_LDK_PEER_LISTENING_PORT: 9736 -> 9737...
    8090: [8090, 8091, 8092, 8093, 8094, 8095], // LINK_HTTP_PORT: 8090 -> 8091...
  }

  // If port has specific range rules
  if (portRanges[basePort]) {
    for (const port of portRanges[basePort]) {
      if (await isPortAvailable(port)) {
        return port
      }
    }
    // If all predefined ports are taken, continue with +1 increment
    let port = portRanges[basePort][portRanges[basePort].length - 1] + 1
    while (port < 65535) {
      if (await isPortAvailable(port)) {
        return port
      }
      port++
    }
  }
  else {
    // For other ports, just increment by 1
    let port = basePort
    while (port < 65535) {
      if (await isPortAvailable(port)) {
        return port
      }
      port++
    }
  }

  throw new Error(`No available port found starting from ${basePort}`)
}

// Automatically assign available ports for key services
async function assignAvailablePorts(config) {
  const portKeys = [
    "LND_RPC_PORT",
    "LND_PEER_LISTEN_PORT",
    "RGB_LISTENING_PORT",
    "RGB_LDK_PEER_LISTENING_PORT",
  ]

  const updatedConfig = { ...config }

  for (const key of portKeys) {
    if (updatedConfig[key]) {
      const basePort = Number.parseInt(updatedConfig[key])
      if (!Number.isNaN(basePort)) {
        try {
          const availablePort = await findAvailablePort(basePort)
          if (availablePort !== basePort) {
            console.log(`Port ${basePort} for ${key} is occupied, using ${availablePort} instead`)
            updatedConfig[key] = availablePort
          }
        }
        catch (error) {
          console.error(`Failed to find available port for ${key}:`, error.message)
        }
      }
    }
  }

  return updatedConfig
}

async function initConfig() {
  const defaultConfig = getDefaultConfig()
  const SETTING_FILE_PATH = defaultConfig.SETTING_FILE_PATH
  const settingFileData = await getSettingFileData(SETTING_FILE_PATH)
  const lnlinkConfig = await getLnlinkConfigByLinkDataPath(defaultConfig.LINK_DATA_PATH)
  if (lnlinkConfig.owner) {
    lnlinkConfig.LINK_OWNER = lnlinkConfig.owner
    lnlinkConfig.LINK_NAME = lnlinkConfig.linkName || "link"
  }
  const processConfig = getProcessConfig()
  let combinedConfig = {
    ...defaultConfig,
    ...settingFileData,
    ...lnlinkConfig,
    ...processConfig,
  }

  // Automatically assign available ports
  if (combinedConfig.ELECTRON_RUN === "true" || combinedConfig.ELECTRON_RUN === true) {
    combinedConfig = await assignAvailablePorts(combinedConfig)
  }

  combinedConfig.LINK_READY = isLinkParamsReady(combinedConfig)
  combinedConfig.LINK_GRPC_HOST = `localhost:${combinedConfig.LND_RPC_PORT}`
  combinedConfig.ENABLE_TOR = combinedConfig.ENABLE_TOR === "true" || combinedConfig.ENABLE_TOR === true
  console.log("finalConfig", combinedConfig)
  linkCache.set("config", combinedConfig)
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
