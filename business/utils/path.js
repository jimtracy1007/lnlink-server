const fs = require("node:fs")
const { getConfig } = require("@business/common/getConfig.js")

const config = getConfig()
const {
  LINK_NETWORK,
  MACAROON_FILE_PATH,
  LND_CERT_FILE_PATH,
  LND_CONFIG_FILE_PATH,
  LINK_DATA_PATH,
} = config

function getConfigFilePath() {
  const relativeConfigPath
      = LINK_DATA_PATH
        ? `${LINK_DATA_PATH}/link/linkConfig.json`
        : "/root/.link/linkConfig.json"
  const relativeMacaroonPath
      = LINK_DATA_PATH
        ? `${LINK_DATA_PATH}/link/admin.macaroon`
        : "/root/.link/admin.macaroon"

  const loopMacaroonPath
      = LINK_DATA_PATH
        ? `${LINK_DATA_PATH}/link/loop.macaroon`
        : "/root/.link/loop.macaroon"

  const originTaprootMacaroonPath
      = LINK_DATA_PATH
        ? `${LINK_DATA_PATH}/tapd/data/${LINK_NETWORK}/admin.macaroon`
        : `/root/.tapd/data/${LINK_NETWORK}/admin.macaroon`

  const taprootMacaroonPath
      = LINK_DATA_PATH
        ? `${LINK_DATA_PATH}/link/taproot.macaroon`
        : "/root/.link/taproot.macaroon"

  const relativeTlsCertPath
      = LINK_DATA_PATH
        ? `${LINK_DATA_PATH}/lnd/tls.cert`
        : "/root/.lnd/tls.cert"

  const lndConfigFilePath
      = LND_CONFIG_FILE_PATH || relativeConfigPath
  const macaroonPath = MACAROON_FILE_PATH || relativeMacaroonPath

  const certFilePath = LND_CERT_FILE_PATH || relativeTlsCertPath

  const channelBackupPath
      = LINK_DATA_PATH
        ? `${LINK_DATA_PATH}/link/channel-all.bak`
        : "/root/.link/channel-all.bak"
  const logsPath
      = LINK_DATA_PATH
        ? `${LINK_DATA_PATH}/logs`
        : "/root/.logs"

  const lndNodeOriginPath
      = LINK_DATA_PATH
        ? `${LINK_DATA_PATH}/lnd`
        : "/root/.lnd"

  const targetNodeBackupPath
      = LINK_DATA_PATH
        ? `${LINK_DATA_PATH}/link/lnd_backup.tar.gz`
        : "/root/.link/lnd_backup.tar.gz"

  const basePath
      = LINK_DATA_PATH
        ? `${LINK_DATA_PATH}`
        : "/root/"

  const rgbBackupPath
      = LINK_DATA_PATH
        ? `/rgb-lightning-node/backup`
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
      = LINK_DATA_PATH
        ? `${LINK_DATA_PATH}/link/link.db`
        : "/root/.link/link.db"

  const path = LINK_DATA_PATH ? `${LINK_DATA_PATH}/link` : "/root/.link"
  if (!fs.existsSync(path)) {
    fs.mkdirSync(path, { recursive: true })
  }

  return dbPath
}
function getMempoolBaseUrl(network) {
  const { LINK_NETWORK } = config
  const NETWORK = network || LINK_NETWORK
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
