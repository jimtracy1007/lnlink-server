const { spawn, exec } = require("node:child_process")
const { writeLNDConfig } = require("@business/common")
const { getConfig } = require("@business/common/getConfig.js")
const linkEvent = require("@business/utils/linkEvent")
const { isLocalENV } = require("@constants/index")

const config = getConfig()

const {
  LIT_NETWORK,
  LIT_NAME,
  LIT_TLSEXTRADOMAIN,
  TAPD_TLSEXTRADOMAIN,
  LIT_TLSEXTRAIP,
  LND_DEBUG_LEVEL,
  LND_TLSEXTRADOMAIN,
  LND_TLSEXTRAIP,
  LINK_NOSTR_NODE_NPUBKEY,
  LINK_NOSTR_NODE_HOST,
  BITCOIND_RPCHOST,
  LINK_ORACLE_SERVER_HOST,
  BITCOIND_RPCUSER,
  BITCOIND_RPCPASS,
  BITCOIND_ZMQBLOCK,
  BITCOIND_ZMQRAWTX,
  LOOP_SERVER,
  TAPD_TLSEXTRAIP,
  LIT_DIR = config.LIT_LOCAL_BASE_PATH
    ? `${config.LIT_LOCAL_BASE_PATH}/litd`
    : "",
  LND_DATA_DIR = config.LIT_LOCAL_BASE_PATH
    ? `${config.LIT_LOCAL_BASE_PATH}/lnd/data`
    : "",
  LND_TLS_CERT_PATH = config.LIT_LOCAL_BASE_PATH
    ? `${config.LIT_LOCAL_BASE_PATH}/lnd/tls.cert`
    : "",
  LND_TLS_KEY_PATH = config.LIT_LOCAL_BASE_PATH
    ? `${config.LIT_LOCAL_BASE_PATH}/lnd/tls.key`
    : "",
  TAPD_DATA_DIR = config.LIT_LOCAL_BASE_PATH
    ? `${config.LIT_LOCAL_BASE_PATH}/tapd/data`
    : "",
  LND_RPC_PORT = 10009,
  LND_LISTEN_PORT = 9735,
  LIT_ENABLE_TOR = false,
  LIT_TOR_SOCKS_PORT = 9050,
  LIT_TOR_CONTROL_PORT = 9051,
} = config
const services = {
  litd: {
    command: process.env.BINARY_PATH
      ? `${process.env.BINARY_PATH}/litd`
      : "litd",
    args: null,
    process: null,
  },
  tor: { command: "tor", args: [], process: null },
}

async function constructLitdArgs(includeTor = false) {
  const TOR_CONFIG = {
    TOR_SOCKS: `127.0.0.1:${LIT_TOR_SOCKS_PORT}`,
    TOR_CONTROL: `127.0.0.1:${LIT_TOR_CONTROL_PORT}`,
  }
  const { TOR_SOCKS, TOR_CONTROL } = TOR_CONFIG
  const args = [
    "--disableui",
    `--network=${LIT_NETWORK}`,
    `--tlsextradomain=${LIT_TLSEXTRADOMAIN}`,
    `--tlsextradomain=${LIT_NAME}-litd-${LIT_NETWORK}`,
    `--tlsextradomain=${TAPD_TLSEXTRADOMAIN}`,
    `--tlsextraip=${LIT_TLSEXTRAIP}`,
    "--tlsextraip=127.0.0.1",
    "--lnd-mode=integrated",

    // "--lnd.noseedbackup",
    "--lnd.bitcoin.active",
    `--lnd.bitcoin.${LIT_NETWORK}`,
    "--lnd.bitcoin.node=bitcoind",
    `--lnd.alias=${LIT_NAME || "lnlink"}`,
    `--lnd.tlsextradomain=${LND_TLSEXTRADOMAIN}`,
    `--lnd.tlsextradomain=${LIT_NAME}-litd-${LIT_NETWORK}`,
    `--lnd.tlsextradomain=${TAPD_TLSEXTRADOMAIN}`,
    "--lnd.tlsextradomain=localhost",
    `--lnd.tlsextraip=${LND_TLSEXTRAIP}`,
    "--lnd.tlsextraip=127.0.0.1",
    // `--lnd.externalip=${LND_EXTERNALIP}`,
    `--lnd.rpclisten=0.0.0.0:${LND_RPC_PORT}`,
    `--lnd.listen=0.0.0.0:${LND_LISTEN_PORT}`,
    // `--lnd.restlisten=0.0.0.0:${LND_REST_PORT}`,
    `--lnd.debuglevel=${LND_DEBUG_LEVEL}`,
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
    `--taproot-assets.tlsextradomain=${TAPD_TLSEXTRADOMAIN}`,
    `--taproot-assets.tlsextraip=${TAPD_TLSEXTRAIP}`,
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
    `--loop.network=${LIT_NETWORK}`,
    "--loop.tlsautorefresh",
    `--loop.server.host=${LOOP_SERVER}`,
    "--loop.server.notls",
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
  return new Promise((resolve, reject) => {
    if (!services[name]) {
      return reject(new Error(`${name} does not exist.`))
    }
    if (name === "tor") {
      exec(`pgrep -f '^${services[name].command}$'`, (_err, stdout) => {
        resolve(stdout.trim() ? "Running" : "Stopped")
      })
    }
    else if (name === "litd") {
      if (isLocalENV) {
        // Check process inside Docker container
        const { LIT_NAME, LIT_NETWORK } = getConfig()
        exec(
          `docker exec ${LIT_NAME}-litd-${LIT_NETWORK} pgrep -f '^${services[name].command}( |$)'`,
          (_err, stdout) => {
            if (!stdout.trim()) {
              resolve("Stopped")
              return
            }
            // Assuming lncli is also available in the container
            exec(
              `docker exec ${LIT_NAME}-litd-${LIT_NETWORK} lncli state`,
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

          exec(`lncli state`, (err) => {
            if (err) {
              console.log("litd process exists but service is not responding")
              resolve("Not Responding")
            }
            else {
              resolve("Running")
            }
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
      const proc = spawn(services[name].command, services[name].args, {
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
    }
  })
}
function stopService(name) {
  const { LIT_NETWORK } = getConfig()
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
      exec(`lncli --network=${LIT_NETWORK} stop`, async (err, stdout) => {
        if (!err) {
          console.log(`${name} stopped gracefully: ${stdout}`)
          return resolve(true)
        }

        if (services[name].process) {
          console.log(`Closing ${name}...`)
          return resolve(await killProcess(services[name].process))
        }
        else {
          return resolve(await findAndKillProcess(services[name].command))
        }
      })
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
  let isStartTor = false
  if (isLocalENV) {
    isStartTor = false
  }
  isStartTor = LIT_ENABLE_TOR === "true" || LIT_ENABLE_TOR === true

  const startStatus = await getTerminalStatus()

  const litdStatus = startStatus.find(item => item.service_name === "litd")

  const torStatus = startStatus.find(item => item.service_name === "tor")

  services.litd.args = await constructLitdArgs(isStartTor)

  if (torStatus?.status === "Stopped" && isStartTor) {
    await startService("tor")
  }
  if (litdStatus?.status === "Stopped") {
    await startService("litd")
  }
  const endStatus = await getTerminalStatus()
  linkEvent.emit("startJobs")
  return endStatus
}
async function configTerminal(config = {}) {
  if (Object.keys(config).length === 0) {
    throw new Error("config is empty")
  }

  const { alias, officialAddr } = config

  writeLNDConfig({ alias, officialAddr })

  const startRet = await startTerminal()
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
