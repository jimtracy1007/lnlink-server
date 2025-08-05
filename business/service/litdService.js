const { spawn, exec } = require("node:child_process")
const fs = require("node:fs")
const { writeLNDConfig, getWalletState } = require("@business/common")
const { getConfig } = require("@business/common/getConfig.js")
const linkEvent = require("@business/utils/linkEvent")

function getBinaryName(baseName) {
  const isWindows = process.platform === "win32"
  return isWindows ? `${baseName}.exe` : baseName
}

const services = {
  litd: {
    command: getConfig().BINARY_PATH ? `${getConfig().BINARY_PATH}/${getBinaryName("litd")}` : getBinaryName("litd"),
    args: null,
    process: null,
  },
  tor: {
    command: getConfig().BINARY_PATH ? `${getConfig().BINARY_PATH}/${getBinaryName("tor")}` : getBinaryName("tor"),
    args: [],
    process: null,
  },
}

async function constructLitdArgs(includeTor = false) {
  const config = getConfig()

  const {
    LINK_NETWORK,
    LINK_NAME,
    LINK_DEBUG,
    LINK_NOSTR_NODE_NPUBKEY,
    LINK_NOSTR_NODE_HOST,
    BITCOIND_RPCHOST,
    LINK_ORACLE_SERVER_HOST,
    BITCOIND_RPCUSER,
    BITCOIND_RPCPASS,
    BITCOIND_ZMQBLOCK,
    BITCOIND_ZMQRAWTX,
    LIT_DIR = config.LINK_DATA_PATH
      ? `${config.LINK_DATA_PATH}/litd`
      : "",
    LND_DATA_DIR = config.LINK_DATA_PATH
      ? `${config.LINK_DATA_PATH}/lnd/data`
      : "",
    LND_TLS_CERT_PATH = config.LINK_DATA_PATH
      ? `${config.LINK_DATA_PATH}/lnd/tls.cert`
      : "",
    LND_TLS_KEY_PATH = config.LINK_DATA_PATH
      ? `${config.LINK_DATA_PATH}/lnd/tls.key`
      : "",
    TAPD_DATA_DIR = config.LINK_DATA_PATH
      ? `${config.LINK_DATA_PATH}/tapd/data`
      : "",
    LND_RPC_PORT = 10009,
    LND_PEER_LISTEN_PORT = 9735,

    LIT_TOR_SOCKS_PORT = 9050,
    LIT_TOR_CONTROL_PORT = 9051,
  } = config
  const TOR_CONFIG = {
    TOR_SOCKS: `127.0.0.1:${LIT_TOR_SOCKS_PORT}`,
    TOR_CONTROL: `127.0.0.1:${LIT_TOR_CONTROL_PORT}`,
  }
  const { TOR_SOCKS, TOR_CONTROL } = TOR_CONFIG
  const args = [
    "--disableui",
    "--httpslisten=",
    `--network=${LINK_NETWORK}`,
    `--tlsextradomain=${LINK_NAME}-litd-${LINK_NETWORK}`,
    `--tlsextradomain=localhost`,
    `--tlsextraip=127.0.0.1`,
    "--lnd-mode=integrated",

    // "--lnd.noseedbackup",
    "--lnd.bitcoin.active",
    `--lnd.bitcoin.${LINK_NETWORK}`,
    "--lnd.bitcoin.node=bitcoind",
    `--lnd.alias=${LINK_NAME || "lnlink"}`,
    `--lnd.tlsextradomain=${LINK_NAME}-litd-${LINK_NETWORK}`,
    `--lnd.tlsextradomain=localhost`,
    "--lnd.tlsextraip=127.0.0.1",
    // "--lnd.reset-wallet-transactions",
    // "--lnd.blockcachesize=209715200",

    // `--lnd.externalip=${LND_EXTERNALIP}`,
    `--lnd.rpclisten=0.0.0.0:${LND_RPC_PORT}`,
    `--lnd.listen=0.0.0.0:${LND_PEER_LISTEN_PORT}`,
    // `--lnd.restlisten=0.0.0.0:${LND_REST_PORT}`,
    `--lnd.debuglevel=${LINK_DEBUG ? "debug" : "info"}`,
    "--lnd.rpcmiddleware.enable",
    "--lnd.protocol.wumbo-channels",
    "--lnd.maxpendingchannels=10",
    "--lnd.protocol.option-scid-alias",
    "--lnd.protocol.zero-conf",
    "--lnd.protocol.simple-taproot-chans",
    "--lnd.protocol.simple-taproot-overlay-chans",
    "--lnd.protocol.custom-message=17",
    "--lnd.allow-circular-route",
    "--lnd.accept-keysend",
    `--lnd.addpeer=${LINK_NOSTR_NODE_NPUBKEY}@${LINK_NOSTR_NODE_HOST}`,
    `--lnd.bitcoind.rpchost=${BITCOIND_RPCHOST}`,
    `--lnd.bitcoind.rpcuser=${BITCOIND_RPCUSER}`,
    `--lnd.bitcoind.rpcpass=${BITCOIND_RPCPASS}`,
    `--lnd.bitcoind.zmqpubrawblock=${BITCOIND_ZMQBLOCK}`,
    `--lnd.bitcoind.zmqpubrawtx=${BITCOIND_ZMQRAWTX}`,
    "--autopilot.disable",

    "--taproot-assets-mode=integrated",
    `--taproot-assets.tlsextradomain=localhost`,
    `--taproot-assets.tlsextraip=127.0.0.1`,
    "--taproot-assets.tlsextraip=127.0.0.1",
    "--taproot-assets.universe.public-access=rw",
    "--taproot-assets.universe.sync-all-assets",
    "--taproot-assets.allow-public-uni-proof-courier",
    "--taproot-assets.allow-public-stats",
    `--taproot-assets.experimental.rfq.priceoracleaddress=rfqrpc://${LINK_ORACLE_SERVER_HOST}`,
    "--faraday-mode=disable",
    "--faraday.min_monitored=24h",
    "--faraday.connect_bitcoin",
    `--faraday.bitcoin.host=${BITCOIND_RPCHOST}`,
    `--faraday.bitcoin.user=${BITCOIND_RPCUSER}`,
    `--faraday.bitcoin.password=${BITCOIND_RPCPASS}`,
    "--faraday.debuglevel=info",
    "--loop-mode=disable",
    /* `--loop.network=${LINK_NETWORK}`,
    "--loop.tlsautorefresh",
    `--loop.server.host=${LOOP_SERVER}`,
    "--loop.server.notls", */
    "--pool-mode=disable",
  ]

  if (LIT_DIR) {
    args.push(`--lit-dir=${LIT_DIR}`)
  }
  if (LND_DATA_DIR) {
    args.push(`--lnd.datadir=${LND_DATA_DIR}`)
  }
  if (LND_TLS_CERT_PATH) {
    args.push(`--lnd.tlscertpath=${LND_TLS_CERT_PATH}`)
  }
  if (LND_TLS_KEY_PATH) {
    args.push(`--lnd.tlskeypath=${LND_TLS_KEY_PATH}`)
  }
  if (TAPD_DATA_DIR) {
    args.push(`--taproot-assets.datadir=${TAPD_DATA_DIR}`)
  }

  if (includeTor) {
    // args.push(...["--lnd.tor.active", "--lnd.tor.v3", "--lnd.tor.skip-proxy-for-clearnet-targets", "--lnd.tor.dns=nodes.lightning.directory", `--lnd.tor.socks=${TOR_SOCKS}`, `--lnd.tor.control=${TOR_CONTROL}`])
    args.push(
      ...[
        "--lnd.tor.active",
        "--lnd.tor.v3",
        "--lnd.tor.skip-proxy-for-clearnet-targets",
        `--lnd.tor.socks=${TOR_SOCKS}`,
        `--lnd.tor.control=${TOR_CONTROL}`,
      ],
    )
    return args
  }

  return args
}

function checkProcess(name) {
  const {
    IS_LOCAL_ENV,
    LINK_NAME,
    LINK_NETWORK,
  } = getConfig()
  return new Promise((resolve, reject) => {
    if (!services[name]) {
      return reject(new Error(`${name} does not exist.`))
    }
    if (name === "tor") {
      exec(`pgrep -f '^${services[name].command}.*SOCKSPort'`, (_err, stdout) => {
        resolve(stdout.trim() ? "Running" : "Stopped")
      })
    }
    else if (name === "litd") {
      if (IS_LOCAL_ENV) {
        // Check process inside Docker container
        exec(
          `docker exec ${LINK_NAME}-litd-${LINK_NETWORK} pgrep -f '^${services[name].command}( |$)'`,
          (_err, stdout) => {
            if (!stdout.trim()) {
              resolve("Stopped")
              return
            }
            // Assuming lncli is also available in the container
            exec(
              `docker exec ${LINK_NAME}-litd-${LINK_NETWORK} lncli state`,
              (err) => {
                if (err) {
                  console.log(
                    "litd process exists in docker but service is not responding",
                  )
                  resolve("Not Responding")
                }
                else {
                  resolve("Running")
                }
              },
            )
          },
        )
      }
      else {
        // Original check for non-Docker environment
        exec(`pgrep -f '^${services[name].command}( |$)'`, (_err, stdout) => {
          if (!stdout.trim()) {
            resolve("Stopped")
            return
          }
          getWalletState().then((_state) => {
            resolve("Running")
          }).catch((_err) => {
            resolve("Not Responding")
          })
        })
      }
    }

    else {
      exec(`pgrep -f '${services[name].command}'`, (_err, stdout) => {
        resolve(stdout.trim() ? "Running" : "Stopped")
      })
    }
  })
}

function getTerminalStatus() {
  return Promise.all(
    Object.keys(services).map(async (name) => {
      const state = await checkProcess(name)
      return { service_name: name, status: state }
    }),
  )
}

function startService(name) {
  return new Promise((resolve, reject) => {
    if (!services[name]) {
      return reject(new Error(`${name}  does not exist.`))
    }
    if (name === "litd") {
      const proc = spawn(services[name].command, services[name].args, {
        stdio: "pipe",
      })
      services[name].process = proc
      proc.stdout.on("data", (data) => {
        const output = data.toString().replace(/\n+/g, "\n").trim()
        if (output) {
          console.log(`[litd] ${output}`)
        }
        if (output.includes("Lightning Terminal (LiT) by Lightning Labs")) {
          console.log("litd is ready")
          resolve(true)
        }
      })
      proc.on("error", (err) => {
        console.error(`Start litd failed: ${err.message}`)
      })
      proc.stderr.on("data", (data) => {
        console.error(`[litd] ${data}`)
      })
    }
    else if (name === "tor") {
      const config = getConfig()
      const {
        ELECTRON_RUN,
        LINK_DATA_PATH,
        LIT_TOR_SOCKS_PORT = 9050,
        LIT_TOR_CONTROL_PORT = 9051,
        HTTPS_PROXY,
      } = config

      const isElectronEnv = ELECTRON_RUN === "true" || ELECTRON_RUN === true

      let dataDirectory
      if (isElectronEnv && LINK_DATA_PATH) {
        dataDirectory = `${LINK_DATA_PATH}/tor`
        if (!fs.existsSync(dataDirectory)) {
          fs.mkdirSync(dataDirectory, { recursive: true })
        }
      }
      else {
        dataDirectory = "/root/.tor"
      }

      const torArgs = [
        "SOCKSPort",
        `127.0.0.1:${LIT_TOR_SOCKS_PORT}`,
        "ControlPort",
        `127.0.0.1:${LIT_TOR_CONTROL_PORT}`,
        "CookieAuthentication",
        "1",
        "CookieAuthFileGroupReadable",
        "1",
        "DataDirectory",
        dataDirectory,
        "Log",
        "notice stdout",
      ]
      if (HTTPS_PROXY) {
        torArgs.push("HTTPSProxy", HTTPS_PROXY)
      }

      console.log("Tor config", torArgs)
      const proc = spawn(services[name].command, torArgs, {
        stdio: "pipe",
      })
      services[name].process = proc
      proc.stdout.on("data", (data) => {
        const output = data.toString().replace(/\n+/g, "\n").trim()
        if (output) {
          console.log(`[tor] ${output}`)
        }
        if (output.includes("100%")) {
          console.log("[tor] is ready")
          resolve(true)
        }
      })

      proc.stderr.on("data", (data) => {
        const errorOutput = data.toString()
        console.error(`[tor] ${errorOutput}`)
        if (errorOutput.includes("User option") || errorOutput.includes("setuid")) {
          console.log("[tor] Detected User permission issue, this is normal in Docker")
        }
      })

      proc.on("error", (err) => {
        console.error(`Start tor failed: ${err.message}`)
        reject(err)
      })
    }
  })
}

function stopService(name) {
  return new Promise((resolve, reject) => {
    if (!services[name]) {
      return reject(new Error(`${name} does not exist`))
    }

    const killProcess = (process, timeout = 10000) => {
      return new Promise((resolve) => {
        process.kill("SIGTERM")

        process.on("exit", (code) => {
          console.log(`${name} exited with code ${code}`)
          services[name].process = null
          resolve(true)
        })

        setTimeout(() => {
          if (services[name].process) {
            console.log(`${name} did not exit in time, forcing shutdown...`)
            services[name].process.kill("SIGKILL")
            services[name].process = null
            resolve(true)
          }
        }, timeout)
      })
    }

    const findAndKillProcess = (command) => {
      return new Promise((resolve, reject) => {
        exec(`pgrep -f '${command}'`, (err, stdout) => {
          if (err) {
            console.error(`Failed to find ${name} process: ${err.message}`)
            return reject(new Error(`Failed to find ${name} process`))
          }

          const pids = stdout.trim().split("\n").filter(Boolean)
          if (pids.length === 0) {
            return resolve(false)
          }

          Promise.all(
            pids.map(
              pid =>
                new Promise((res) => {
                  exec(`kill -15 ${pid}`, (err) => {
                    if (err) {
                      console.error(`Failed to stop ${name}: ${err.message}`)
                    }
                    else {
                      console.log(`${name} process ${pid} stopped`)
                    }
                    res(true)
                  })
                }),
            ),
          ).then(() => resolve(true))
        })
      })
    }

    if (name === "litd") {
      if (services[name].process) {
        console.log(`Closing ${name}...`)
        return resolve(killProcess(services[name].process))
      }
      else {
        return resolve(findAndKillProcess(services[name].command))
      }
    }
    else if (name === "tor") {
      if (services[name].process) {
        return resolve(killProcess(services[name].process, 5000))
      }
      else {
        return resolve(findAndKillProcess(services[name].command, 5000))
      }
    }
  })
}

async function startTerminal() {
  const { ENABLE_TOR } = getConfig()
  const isStartTor = ENABLE_TOR === "true" || ENABLE_TOR === true

  const startStatus = await getTerminalStatus()

  const litdStatus = startStatus.find(item => item.service_name === "litd")

  const torStatus = startStatus.find(item => item.service_name === "tor")

  services.litd.args = await constructLitdArgs(isStartTor)
  if (torStatus?.status === "Stopped" && isStartTor) {
    startService("tor")
  }
  if (litdStatus?.status === "Stopped") {
    await startService("litd")
  }
  const endStatus = await getTerminalStatus()
  console.log("Terminal start success,emit startJobs")
  linkEvent.emit("startJobs")
  return endStatus
}

async function configTerminal(config = {}) {
  if (Object.keys(config).length === 0) {
    throw new Error("config is empty")
  }
  const { linkName } = config
  writeLNDConfig({ linkName })
  const startRet = await restartTerminal()
  return startRet
}
async function stopTerminal() {
  const stopRet = await stopService("litd")
  return stopRet
}
async function restartTerminal() {
  const stopRet = await stopTerminal()
  if (stopRet) {
    const startRet = await startTerminal()
    return startRet
  }
  return false
}
module.exports = {
  startTerminal,
  getTerminalStatus,
  configTerminal,
  stopService,
  startService,
  stopTerminal,
  restartTerminal,
}
