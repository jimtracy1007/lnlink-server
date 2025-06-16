const fs = require("node:fs")
const { getConfig } = require("@business/common/getConfig.js")

const config = getConfig()
const { LIT_NETWORK, MACAROON_FILE_PATH, LND_CERT_FILE_PATH, LINK_NO_TLS, LND_CONFIG_FILE_PATH, LIT_LOCAL_BASE_PATH } = config

function getConfigFilePath() {
  const relativeConfigPath
      = LIT_LOCAL_BASE_PATH
        ? `${LIT_LOCAL_BASE_PATH}/link/lnNodeConfig.json`
        : "/root/.link/lnNodeConfig.json"
  const relativeMacaroonPath
      = LIT_LOCAL_BASE_PATH
        ? `${LIT_LOCAL_BASE_PATH}/link/admin.macaroon`
        : "/root/.link/admin.macaroon"

  const loopMacaroonPath
      = LIT_LOCAL_BASE_PATH
        ? `${LIT_LOCAL_BASE_PATH}/link/loop.macaroon`
        : "/root/.link/loop.macaroon"

  const originTaprootMacaroonPath
      = LIT_LOCAL_BASE_PATH
        ? `${LIT_LOCAL_BASE_PATH}/tapd/data/${LIT_NETWORK}/admin.macaroon`
        : `/root/.tapd/data/${LIT_NETWORK}/admin.macaroon`

  const taprootMacaroonPath
      = LIT_LOCAL_BASE_PATH
        ? `${LIT_LOCAL_BASE_PATH}/link/taproot.macaroon`
        : "/root/.link/taproot.macaroon"

  const relativeTlsCertPath
      = LIT_LOCAL_BASE_PATH
        ? `${LIT_LOCAL_BASE_PATH}/lnd/tls.cert`
        : "/root/.lnd/tls.cert"

  const lndConfigFilePath
      = LND_CONFIG_FILE_PATH || relativeConfigPath
  const macaroonPath = MACAROON_FILE_PATH || relativeMacaroonPath

  const certFilePath = Number(LINK_NO_TLS)
    ? ""
    : LND_CERT_FILE_PATH || relativeTlsCertPath

  const channelBackupPath
      = LIT_LOCAL_BASE_PATH
        ? `${LIT_LOCAL_BASE_PATH}/link/channel-all.bak`
        : "/root/.link/channel-all.bak"
  const logsPath
      = LIT_LOCAL_BASE_PATH
        ? `${LIT_LOCAL_BASE_PATH}/logs`
        : "/root/.logs"

  const lndNodeOriginPath
      = LIT_LOCAL_BASE_PATH
        ? `${LIT_LOCAL_BASE_PATH}/lnd`
        : "/root/.lnd"

  const targetNodeBackupPath
      = LIT_LOCAL_BASE_PATH
        ? `${LIT_LOCAL_BASE_PATH}/link/lnd_backup.tar.gz`
        : "/root/.link/lnd_backup.tar.gz"

  const basePath
      = LIT_LOCAL_BASE_PATH
        ? `${LIT_LOCAL_BASE_PATH}`
        : "/root/"

  const rgbBackupPath
      = LIT_LOCAL_BASE_PATH
        ? `${LIT_LOCAL_BASE_PATH}/rgb/backup`
        : "/root/.rgb/backup"

  return {
    lndConfigFilePath,
    macaroonPath,
    taprootMacaroonPath,
    originTaprootMacaroonPath,
    loopMacaroonPath,
    certFilePath,
    channelBackupPath,
    lndNodeOriginPath,
    targetNodeBackupPath,
    basePath,
    logsPath,
    rgbBackupPath,
  }
}

function getDbPath() {
  const dbPath
      = LIT_LOCAL_BASE_PATH
        ? `${LIT_LOCAL_BASE_PATH}/link/link.db`
        : "/root/.link/link.db"

  const path = LIT_LOCAL_BASE_PATH ? `${LIT_LOCAL_BASE_PATH}/link` : "/root/.link"
  if (!fs.existsSync(path)) {
    fs.mkdirSync(path, { recursive: true })
  }

  return dbPath
}
function getMempoolBaseUrl(network) {
  const { LIT_NETWORK } = config
  const NETWORK = network || LIT_NETWORK
  const baseURl
      = NETWORK === "testnet"
        ? "https://mempool.space/testnet/api"
        : "https://mempool.space/api"
  return baseURl
}
module.exports = {
  getConfigFilePath,
  getDbPath,
  getMempoolBaseUrl,
}
