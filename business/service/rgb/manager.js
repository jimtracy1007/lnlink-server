const { spawn, exec } = require("node:child_process")
const { getConfig } = require("@business/common/getConfig.js")
// const linkEvent = require("@business/utils/linkEvent")
const { isLocalENV } = require("@constants/index")

const config = getConfig()

const { RGB_NETWORK, LIT_NAME, LIT_NETWORK, LIT_ENABLE_TOR, RGB_LDK_PEER_LISTENING_PORT = 9736, LIT_TOR_SOCKS_PORT = 9050, LIT_TOR_CONTROL_PORT = 9051, LIT_LOCAL_BASE_PATH, BINARY_PATH } = config
const services = {
  rgb: {
    command: BINARY_PATH
      ? `${BINARY_PATH}/rgb-lightning-node`
      : "rgb-lightning-node",
    baseArgs: [LIT_LOCAL_BASE_PATH ? `${LIT_LOCAL_BASE_PATH}/rgb` : "/root/.rgb"],
    args: null,
    process: null,
  },
  tor: { command: "tor", args: [], process: null },
}
const TOR_CONFIG = {
  TOR_SOCKS: `127.0.0.1:${LIT_TOR_SOCKS_PORT}`,
  TOR_CONTROL: `127.0.0.1:${LIT_TOR_CONTROL_PORT}`,
}
async function constructLitdArgs(injectArgs = []) {
  const args = [
    `--daemon-listening-port=3001`,
    `--network=${RGB_NETWORK}`,
    `--ldk-peer-listening-port=${RGB_LDK_PEER_LISTENING_PORT}`,
    "--max-media-upload-size-mb=5",
  ]

  return [...services.rgb.baseArgs, ...args, ...injectArgs]
}

function checkProcess(name) {
  return new Promise((resolve, reject) => {
    if (name === "tor") {
      exec(`pgrep -f '^${services[name].command}$'`, (_err, stdout) => {
        resolve(stdout.trim() ? "Running" : "Stopped")
      })
    }
    else if (name === "rgb") {
      if (isLocalENV) {
        // Check process inside Docker containe
        exec(
          `docker exec ${LIT_NAME}-rgb-${LIT_NETWORK} pgrep -f 'rgb-lightning-node'`,
          (_err, stdout) => {
            resolve(stdout.trim() ? "Running" : "Stopped")
          },
        )
      }
      else {
        // Original check for non-Docker environment
        exec(`pgrep -f 'rgb-lightning-node'`, (_err, stdout) => {
          console.log("🚀 ~ exec ~ stdout:", stdout)
          resolve(stdout.trim() ? "Running" : "Stopped")
        })
      }
    }
    else {
      return reject(new Error(`${name} does not exist.`))
    }
  })
}

async function getRGBStatus() {
  return Promise.all(
    Object.keys(services).map(async (name) => {
      const state = await checkProcess(name)
      return { service_name: name, status: state }
    }),
  )
}

function startService(name, includeTor = false) {
  return new Promise((resolve, reject) => {
    if (name === "rgb") {
      const env = includeTor
        ? {
            ALL_PROXY: `socks5:${TOR_CONFIG.TOR_SOCKS}`,
            HTTP_PROXY: `socks5:${TOR_CONFIG.TOR_SOCKS}`,
            HTTPS_PROXY: `socks5:${TOR_CONFIG.TOR_SOCKS}`,
          }
        : {}
      // console.log(services[name].command, services[name].args, env)
      const proc = spawn(services[name].command, services[name].args, {
        stdio: "pipe",
        env,
      })
      services[name].process = proc
      proc.stdout.on("data", (data) => {
        const output = data.toString().replace(/\n+/g, "\n").trim()
        if (output) {
          console.log(`[rgb] ${output}`)
        }
        if (output.includes("Listening on")) {
          console.log("rgb is ready")
          resolve(true)
        }
      })
      proc.on("error", (err) => {
        console.error(`Start rgb failed: ${err.message}`)
        reject(err)
      })
      proc.stderr.on("data", (data) => {
        console.error(`[rgb] ${data}`)
        reject(new Error(`Start rgb failed: ${data}`))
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
      proc.on("error", (err) => {
        console.error(`Start tor failed: ${err.message}`)
        reject(err)
      })
      proc.stderr.on("data", (data) => {
        console.error(`[tor] ${data}`)
        reject(new Error(`Start tor failed: ${data}`))
      })
    }
  })
}

async function startRGB() {
  const startStatus = await getRGBStatus()
  const isStartTor = LIT_ENABLE_TOR === "true" || LIT_ENABLE_TOR === true
  const rgbStatus = startStatus.find(item => item.service_name === "rgb")
  // console.log("🚀 ~ startRGB ~ rgbStatus:", rgbStatus)
  const torStatus = startStatus.find(item => item.service_name === "tor")

  if (torStatus?.status === "Stopped" && isStartTor) {
    await startService("tor")
  }
  if (rgbStatus?.status === "Stopped") {
    console.log("starting rgb")
    const injectArgs = isStartTor ? [`--socks5-proxy=${TOR_CONFIG.TOR_SOCKS}`] : []
    services.rgb.args = await constructLitdArgs(injectArgs)
    await startService("rgb", isStartTor)
  }
  const endStatus = await getRGBStatus()
  return endStatus
}

async function stopRGB() {
  // const { RGB_NETWORK } = getConfig() // Assuming RGB_NETWORK is used for stopping, but seems unused in this refactor
  const name = "rgb" // Define name locally for consistency
  const findAndKillProcess = (command) => {
    return new Promise((resolve, reject) => {
      exec(`pgrep -f '${command}'`, (err, stdout) => {
        if (err) {
          console.error(`Failed to find ${name} process: ${err.message}`)
          return reject(new Error(`Failed to find ${name} process`))
        }
        const pids = stdout.trim().split("\n").filter(Boolean)
        if (pids.length === 0) {
          console.log(`${name} process not found. Already stopped?`)
          return resolve(false)
        }

        Promise.all(
          pids.map(
            pid =>
              new Promise((res) => {
                exec(`kill -15 ${pid}`, (err) => {
                  if (err) {
                    console.error(
                      `Failed to stop ${name} process ${pid}: ${err.message}`,
                    )
                    res(false) // Resolve with false for this pid if killing fails
                  }
                  else {
                    console.log(`${name} process ${pid} stopped`)
                    res(true)
                  }
                })
              }),
          ),
        )
          .then((results) => {
            resolve(results.every(r => r)) // Resolve true if all killed, false otherwise
          })
          .catch(reject) // Propagate any errors from Promise.all
      })
    })
  }
  // Attempt graceful shutdown first
  return new Promise((resolve, reject) => {
    // Keeping the top-level promise for consistent return type
    exec(`pkill -SIGTERM -f 'rgb-lightning-node'`, async (err, stdout) => {
      if (!err) {
        console.log(`${name} stopped gracefully: ${stdout}`)
        return resolve(true)
      }
      console.warn(
        `Graceful shutdown of ${name} failed: ${err.message}. Attempting to kill process.`,
      ) // Log error
      // If graceful shutdown fails, find and kill the process
      try {
        const killed = await findAndKillProcess("rgb-lightning-node")
        resolve(killed)
      }
      catch (killErr) {
        console.error(`Failed to kill ${name} process: ${killErr.message}`)
        reject(killErr) // Reject the top-level promise on failure
      }
    })
  })
}

async function restartRGB() {
  const startStatus = await getRGBStatus()
  const rgbStatus = startStatus.find(item => item.service_name === "rgb")
  if (rgbStatus?.status === "Running") {
    await stopRGB()
  }
  await startRGB()
  const endStatus = await getRGBStatus()
  return endStatus
}

module.exports = {
  startRGB,
  getRGBStatus,
  stopRGB,
  restartRGB,
}
