const { spawn, exec } = require("node:child_process")

const litdArgs = [
  "--httpslisten=0.0.0.0:8443",
  "--insecure-httplisten=0.0.0.0:8442",
  `--uipassword=${process.env.LIT_UI_PASSWORD}`,
  `--network=${process.env.LIT_NETWORK}`,
  `--tlsextradomain=${process.env.LIT_TLSEXTRADOMAIN}`,
  `--tlsextradomain=${process.env.LIT_NAME}-litd-${process.env.LIT_NETWORK}`,
  `--tlsextradomain=${process.env.TAPD_TLSEXTRADOMAIN}`,
  `--tlsextraip=${process.env.LIT_TLSEXTRAIP}`,
  "--tlsextraip=127.0.0.1",

  "--lnd-mode=integrated",
  "--lnd.bitcoin.active",
  `--lnd.bitcoin.${process.env.LIT_NETWORK}`,
  "--lnd.bitcoin.node=bitcoind",
  `--lnd.alias=${process.env.LND_ALIAS}`,
  `--lnd.tlsextradomain=${process.env.LIT_TLSEXTRADOMAIN}`,
  `--lnd.tlsextradomain=${process.env.LIT_NAME}-litd-${process.env.LIT_NETWORK}`,
  `--lnd.tlsextradomain=${process.env.TAPD_TLSEXTRADOMAIN}`,
  "--lnd.tlsextradomain=localhost",
  `--lnd.tlsextraip=${process.env.LIT_TLSEXTRAIP}`,
  "--lnd.tlsextraip=127.0.0.1",
  `--lnd.externalip=${process.env.LND_EXTERNALIP}`,
  "--lnd.rpclisten=0.0.0.0:10009",
  "--lnd.listen=0.0.0.0:9735",
  "--lnd.debuglevel=debug",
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
  `--lnd.addpeer=${process.env.NOSTR_NODE_NPUBKEY}@${process.env.NOSTR_NODE_HOST}`,

  `--lnd.bitcoind.rpchost=${process.env.BITCOIND_RPCHOST}`,
  `--lnd.bitcoind.rpcuser=${process.env.BITCOIND_RPCUSER}`,
  `--lnd.bitcoind.rpcpass=${process.env.BITCOIND_RPCPASS}`,
  `--lnd.bitcoind.zmqpubrawblock=${process.env.BITCOIND_ZMQBLOCK}`,
  `--lnd.bitcoind.zmqpubrawtx=${process.env.BITCOIND_ZMQRAWTX}`,

  "--autopilot.disable",

  "--lnd.tor.active",
  "--lnd.tor.v3",
  "--lnd.tor.skip-proxy-for-clearnet-targets",
  "--lnd.tor.dns=nodes.lightning.directory",
  `--lnd.tor.socks=${process.env.TOR_SOCKS}`,
  `--lnd.tor.control=${process.env.TOR_CONTROL}`,

  "--taproot-assets-mode=integrated",
  `--taproot-assets.tlsextradomain=${process.env.TAPD_TLSEXTRADOMAIN}`,
  `--taproot-assets.tlsextraip=${process.env.TAPD_TLSEXTRAIP}`,
  "--taproot-assets.tlsextraip=127.0.0.1",
  "--taproot-assets.universe.public-access=r",
  "--taproot-assets.universe.sync-all-assets",
  "--taproot-assets.allow-public-uni-proof-courier",
  "--taproot-assets.allow-public-stats",
  `--taproot-assets.experimental.rfq.priceoracleaddress=rfqrpc://${process.env.ORACLE_SERVER_HOST}`,

  "--faraday-mode=disable",
  "--faraday.min_monitored=24h",
  "--faraday.connect_bitcoin",
  `--faraday.bitcoin.host=${process.env.BITCOIND_RPCHOST}`,
  `--faraday.bitcoin.user=${process.env.BITCOIND_RPCUSER}`,
  `--faraday.bitcoin.password=${process.env.BITCOIND_RPCPASS}`,
  "--faraday.debuglevel=info",

  "--loop-mode=disable",
  `--loop.network=${process.env.LIT_NETWORK}`,
  "--loop.tlsautorefresh",
  `--loop.server.host=${process.env.LOOP_SERVER}`,
  "--loop.server.notls",

  "--pool-mode=disable",
]

const services = {
  litd: {
    command: "litd",
    args: litdArgs,
    process: null,
    restartAttempts: 0,
    maxRestarts: 5,
  },
  app: { command: "node", args: ["app.js"], process: null },
  tor: { command: "tor", args: [], process: null },
}

function startService(name, callback) {
  if (services[name] && !services[name].process) {
    console.log(`Starting ${name}...`)
    const proc = spawn(services[name].command, services[name].args, { stdio: name === "litd" ? "pipe" : "inherit" })
    services[name].process = proc

    if (name === "litd") {
      let ready = false
      const timeout = setTimeout(() => {
        if (!ready) {
          console.log("litd startup timeout. Proceeding with app.js...")
          callback && callback()
        }
      }, 30000)

      proc.stdout.on("data", (data) => {
        const output = data.toString().replace(/\n+/g, "\n").trim()
        if (output) {
          console.log(`[litd] ${output}`)
        }
        if (output.includes("Server is now active")) {
          clearTimeout(timeout)
          ready = true
          services.litd.restartAttempts = 0
          console.log("litd is ready. Starting app.js...")
          callback && callback()
        }
      })
    }

    proc.on("exit", (code) => {
      console.log(`${name} exited with code ${code}`)
      services[name].process = null

      if (name === "litd" && code !== 0 && services.litd.restartAttempts < services.litd.maxRestarts) {
        services.litd.restartAttempts++
        console.log(`litd crashed. Restarting (${services.litd.restartAttempts}/${services.litd.maxRestarts})...`)
        setTimeout(() => startService("litd", () => startService("app")), 5000)
      }
    })
  }
  else {
    console.log(`${name} is already running or does not exist.`)
  }
}

function stopService(name, callback) {
  if (services[name] && services[name].process) {
    console.log(`Stopping ${name}...`)
    const proc = services[name].process

    // Send SIGTERM first, then SIGKILL if necessary
    proc.kill("SIGTERM")
    const timeoutId = setTimeout(() => {
      if (proc.exitCode === null) { // Process is still running
        console.warn(`${name} did not terminate gracefully. Sending SIGKILL...`)
        proc.kill("SIGKILL")
      }
    }, 5000)

    proc.on("exit", (code) => {
      clearTimeout(timeoutId)
      console.log(`${name} exited with code ${code}`)
      services[name].process = null
      services[name].restartAttempts = 0
      callback && callback()
    })
  }
  else {
    console.log(`${name} is not running.`)
    callback && callback()
  }
}
function restartService(name) {
  stopService(name, () => startService(name))
}

function startAll() {
  startService("tor")
  startService("litd")
  startService("app")
}

function stopAll(callback) {
  let pending = Object.keys(services).length
  Object.keys(services).forEach((name) => {
    stopService(name, () => {
      pending--
      if (pending === 0)
        callback && callback()
    })
  })
}

function restartAll() {
  stopAll(() => setTimeout(startAll, 2000))
}

function checkProcess(name, callback) {
  exec(`pgrep -f '${services[name].command}'`, (_err, stdout) => {
    callback(stdout.trim() ? "Running" : "Stopped")
  })
}

function status() {
  console.log("Service Status:")
  Object.keys(services).forEach((name) => {
    checkProcess(name, state => console.log(`${name}: ${state}`))
  })
}

const command = process.argv[2]
const serviceName = process.argv[3]

switch (command) {
  case "start":
    serviceName ? startService(serviceName) : startAll()
    break
  case "stop":
    serviceName ? stopService(serviceName) : stopAll()
    break
  case "restart":
  case "reload":
    serviceName ? restartService(serviceName) : restartAll()
    break
  case "status":
    status()
    break
  default:
    console.log("Usage: node start.js <start|stop|restart|reload|status> [service]")
}
