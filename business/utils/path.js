const fs = require("node:fs")
const path = require("node:path")
const { isLocalENV } = require("@constants/index")

function getConfigFilePath() {
  const baseUrl = `../../docker/volumes/${process.env.LIT_NAME}/link`
  const LIT_DATA_PATH = process.env.LIT_DATA_PATH
  if (!fs.existsSync(path.join(__dirname, baseUrl))) {
    fs.mkdirSync(path.join(__dirname, baseUrl), { recursive: true })
  }
  const relativeConfigPath
      = isLocalENV
        ? path.join(
            __dirname,
            `../../docker/volumes/${process.env.LIT_NAME}/link/lnNodeConfig.json`,
          )
        : "/root/.link/lnNodeConfig.json"
  const relativeMacaroonPath
      = isLocalENV
        ? path.join(
            __dirname,
            `../../docker/volumes/${process.env.LIT_NAME}/link/admin.macaroon`,
          )
        : "/root/.link/admin.macaroon"

  const loopMacaroonPath
      = isLocalENV
        ? path.join(
            __dirname,
            `../../docker/volumes/${process.env.LIT_NAME}/link/loop.macaroon`,
          )
        : "/root/.link/loop.macaroon"
  const originTaprootMacaroonPath
      = isLocalENV
        ? `${LIT_DATA_PATH}/tapd/data/${process.env.LIT_NETWORK}/admin.macaroon`
        : `/root/.tapd/data/${process.env.LIT_NETWORK}/admin.macaroon`
  const taprootMacaroonPath
      = isLocalENV
        ? path.join(
            __dirname,
            `../../docker/volumes/${process.env.LIT_NAME}/link/taproot.macaroon`,
          )
        : "/root/.link/taproot.macaroon"
  const relativeTlsCertPath
      = isLocalENV
        ? `${LIT_DATA_PATH}/lnd/tls.cert`
        : "/root/.lnd/tls.cert"
  const lndConfigFilePath
      = process.env.LND_CONFIG_FILE_PATH || relativeConfigPath
  const macaroonPath = process.env.MACAROON_FILE_PATH || relativeMacaroonPath

  const certFilePath = Number(process.env.NO_TLS)
    ? ""
    : process.env.CERT_FILE_PATH || relativeTlsCertPath

  const channelBackupPath
      = isLocalENV
        ? path.join(
            __dirname,
            `../../docker/volumes/${process.env.LIT_NAME}/link/channel-all.bak`,
          )
        : "/root/.link/channel-all.bak"
  const logsPath
      = isLocalENV
        ? path.join(
            __dirname,
            `../../docker/volumes/${process.env.LIT_NAME}/logs`,
          )
        : "/root/.logs"
  const lndNodeOriginPath
      = isLocalENV
        ? `${LIT_DATA_PATH}/lnd`
        : "/root/.lnd"
  const targetNodeBackupPath
      = isLocalENV
        ? path.join(
            __dirname,
            `../../docker/volumes/${process.env.LIT_NAME}/link/lnd_backup.tar.gz`,
          )
        : "/root/.link/lnd_backup.tar.gz"
  const basePath
      = isLocalENV
        ? path.join(__dirname, `../../docker/volumes/${process.env.LIT_NAME}`)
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
  const relativeConfigPath
      = isLocalENV
        ? path.join(
            __dirname,
            `../../docker/volumes/${process.env.LIT_NAME}/link/link.db`,
          )
        : "/root/.link/link.db"
  const dbPath = process.env.WRAPPER_DB_PATH || relativeConfigPath
  return dbPath
}
function getMempoolBaseUrl(network) {
  const NETWORK = network || process.env.LIT_NETWORK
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
