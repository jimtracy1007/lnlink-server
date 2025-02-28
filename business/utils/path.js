const fs = require("node:fs")
const path = require("node:path")

function getConfigFilePath() {
  const baseUrl = `../../docker/volumes/${process.env.SERVICENAME}/wrapper`
  if (!fs.existsSync(path.join(__dirname, baseUrl))) {
    fs.mkdirSync(path.join(__dirname, baseUrl), { recursive: true })
  }
  const relativeConfigPath
      = process.env.CUR_ENV === "local"
        ? path.join(
            __dirname,
            `../../docker/volumes/${process.env.SERVICENAME}/wrapper/lnNodeConfig.json`,
          )
        : "/wrapper/lnNodeConfig.json"
  const relativeMacaroonPath
      = process.env.CUR_ENV === "local"
        ? path.join(
            __dirname,
            `../../docker/volumes/${process.env.SERVICENAME}/wrapper/admin.macaroon`,
          )
        : "/wrapper/admin.macaroon"

  const loopMacaroonPath
      = process.env.CUR_ENV === "local"
        ? path.join(
            __dirname,
            `../../docker/volumes/${process.env.SERVICENAME}/wrapper/loop.macaroon`,
          )
        : "/wrapper/loop.macaroon"
  const originTaprootMacaroonPath
      = process.env.CUR_ENV === "local"
        ? path.join(
            __dirname,
            `../../docker/volumes/${process.env.SERVICENAME}/tapd/data/${process.env.NETWORK}/admin.macaroon`,
          )
        : `/tapd/data/${process.env.NETWORK}/admin.macaroon`
  const taprootMacaroonPath
      = process.env.CUR_ENV === "local"
        ? path.join(
            __dirname,
            `../../docker/volumes/${process.env.SERVICENAME}/wrapper/taproot.macaroon`,
          )
        : "/wrapper/taproot.macaroon"
  const relativeTlsCertPath
      = process.env.CUR_ENV === "local"
        ? path.join(
            __dirname,
            `../../docker/volumes/${process.env.SERVICENAME}/lnd/tls.cert`,
          )
        : "/lnd/tls.cert"
  const lndConfigFilePath
      = process.env.LND_CONFIG_FILE_PATH || relativeConfigPath
  const macaroonPath = process.env.MACAROON_FILE_PATH || relativeMacaroonPath

  const certFilePath = Number(process.env.NO_TLS)
    ? ""
    : process.env.CERT_FILE_PATH || relativeTlsCertPath

  const channelBackupPath
      = process.env.CUR_ENV === "local"
        ? path.join(
            __dirname,
            `../../docker/volumes/${process.env.SERVICENAME}/wrapper/channel-all.bak`,
          )
        : "/wrapper/channel-all.bak"
  const lndNodeOriginPath
      = process.env.CUR_ENV === "local"
        ? path.join(__dirname, `../../docker/volumes/${process.env.SERVICENAME}/lnd`)
        : "/lnd"
  const targetNodeBackupPath
      = process.env.CUR_ENV === "local"
        ? path.join(
            __dirname,
            `../../docker/volumes/${process.env.SERVICENAME}/wrapper/lnd_backup.tar.gz`,
          )
        : "/wrapper/lnd_backup.tar.gz"
  const basePath
      = process.env.CUR_ENV === "local"
        ? path.join(__dirname, `../../docker/volumes/${process.env.SERVICENAME}`)
        : "/"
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
  }
}

function getDbPath() {
  const relativeConfigPath
      = process.env.CUR_ENV === "local"
        ? path.join(
            __dirname,
            `../../docker/volumes/${process.env.SERVICENAME}/wrapper/wrapper.db`,
          )
        : "/wrapper/wrapper.db"
  const dbPath = process.env.WRAPPER_DB_PATH || relativeConfigPath
  return dbPath
}
function getMempoolBaseUrl(network) {
  const NETWORK = network || process.env.NETWORK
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
