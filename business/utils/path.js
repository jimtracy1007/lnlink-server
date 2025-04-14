const fs = require("node:fs")
const path = require("node:path")
const { getConfig } = require("@business/common/getConfig.js")
const { isLocalENV } = require("@constants/index")

function getConfigFilePath() {
  const config = getConfig()
  const { LIT_NAME, LIT_DATA_PATH, LIT_NETWORK, MACAROON_FILE_PATH, LND_CERT_FILE_PATH, LINK_NO_TLS, LND_CONFIG_FILE_PATH } = config
  const baseUrl = `../../docker/volumes/${LIT_NAME}/link`
  if (!fs.existsSync(path.join(__dirname, baseUrl))) {
    fs.mkdirSync(path.join(__dirname, baseUrl), { recursive: true })
  }
  const relativeConfigPath
      = isLocalENV
        ? `${LIT_DATA_PATH}/${LIT_NAME}/link/lnNodeConfig.json`
        : "/root/.link/lnNodeConfig.json"
  const relativeMacaroonPath
      = isLocalENV
        ? `${LIT_DATA_PATH}/${LIT_NAME}/link/admin.macaroon`
        : "/root/.link/admin.macaroon"

  const loopMacaroonPath
      = isLocalENV
        ? `${LIT_DATA_PATH}/${LIT_NAME}/link/loop.macaroon`
        : "/root/.link/loop.macaroon"
  const originTaprootMacaroonPath
      = isLocalENV
        ? `${LIT_DATA_PATH}/tapd/data/${LIT_NETWORK}/admin.macaroon`
        : `/root/.tapd/data/${LIT_NETWORK}/admin.macaroon`
  const taprootMacaroonPath
      = isLocalENV
        ? `${LIT_DATA_PATH}/${LIT_NAME}/link/taproot.macaroon`
        : "/root/.link/taproot.macaroon"
  const relativeTlsCertPath
      = isLocalENV
        ? `${LIT_DATA_PATH}/lnd/tls.cert`
        : "/root/.lnd/tls.cert"

  const lndConfigFilePath
      = LND_CONFIG_FILE_PATH || relativeConfigPath
  const macaroonPath = MACAROON_FILE_PATH || relativeMacaroonPath

  const certFilePath = Number(LINK_NO_TLS)
    ? ""
    : LND_CERT_FILE_PATH || relativeTlsCertPath

  const channelBackupPath
      = isLocalENV
        ? `${LIT_DATA_PATH}/${LIT_NAME}/link/channel-all.bak`
        : "/root/.link/channel-all.bak"
  const logsPath
      = isLocalENV
        ? `${LIT_DATA_PATH}/${LIT_NAME}/logs`
        : "/root/.logs"

  const lndNodeOriginPath
      = isLocalENV
        ? `${LIT_DATA_PATH}/lnd`
        : "/root/.lnd"

  const targetNodeBackupPath
      = isLocalENV
        ? `${LIT_DATA_PATH}/${LIT_NAME}/link/lnd_backup.tar.gz`
        : "/root/.link/lnd_backup.tar.gz"

  const basePath
      = isLocalENV
        ? `${LIT_DATA_PATH}/${LIT_NAME}`
        : "/root/"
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
  }
}

function getDbPath() {
  const config = getConfig()
  const { LIT_NAME, LIT_DATA_PATH } = config
  const dbPath
      = isLocalENV
        ? `${LIT_DATA_PATH}/${LIT_NAME}/link/link.db`
        : "/root/.link/link.db"

  if (!isLocalENV) {
    const path = "/root/.link"
    if (!fs.existsSync(path)) {
      fs.mkdirSync(path, { recursive: true })
    }
  }
  return dbPath
}
function getMempoolBaseUrl(network) {
  const config = getConfig()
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
