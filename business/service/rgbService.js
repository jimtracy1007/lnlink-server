const { spawn, exec } = require("node:child_process")
const { getConfig } = require("@business/common/getConfig.js")
// const linkEvent = require("@business/utils/linkEvent")

const services = {
  rgb: {
    command: "rgb-lightning-node",
    baseArgs: ["/root/.rgb"],
    args: null,
    process: null,
  },
}

async function constructLitdArgs() {
  const config = getConfig()

  const {
    RGB_NETWORK,
  } = config

  const args = [
    "--daemon-listening-port=3001",
    `--network=${RGB_NETWORK}`,
    "--ldk-peer-listening-port=9736",
    "--max-media-upload-size-mb=5",
  ]

  return args
}

function checkProcess() {
  return new Promise((resolve) => {
    exec(`pgrep -f 'rgb-lightning-node'`, (_err, stdout) => {
      resolve(stdout.trim() ? "Running" : "Stopped")
    })
  })
}

async function getRGBStatus() {
  const state = await checkProcess()
  return { service_name: "rgb", status: state }
}

function startService(name = "rgb") {
  return new Promise((resolve, reject) => {
    const proc = spawn(services[name].command, services[name].args, {
      stdio: "pipe",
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
  })
}
async function startRGB() {
  const startStatus = await getRGBStatus()
  const additionalArgs = await constructLitdArgs() // Get additional arguments

  // Combine base arguments with additional arguments
  services.rgb.args = [...services.rgb.baseArgs, ...additionalArgs]

  if (startStatus.status === "Stopped") {
    console.log("starting rgb")
    await startService("rgb")
  }
  const endStatus = await getRGBStatus()
  // linkEvent.emit("startJobs") // commented out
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
                    console.error(`Failed to stop ${name} process ${pid}: ${err.message}`)
                    res(false) // Resolve with false for this pid if killing fails
                  }
                  else {
                    console.log(`${name} process ${pid} stopped`)
                    res(true)
                  }
                })
              }),
          ),
        ).then((results) => {
          resolve(results.every(r => r)) // Resolve true if all killed, false otherwise
        }).catch(reject) // Propagate any errors from Promise.all
      })
    })
  }

  // Attempt graceful shutdown first
  return new Promise((resolve, reject) => { // Keeping the top-level promise for consistent return type
    exec(`pkill -SIGTERM -f 'rgb-lightning-node'`, async (err, stdout) => {
      if (!err) {
        console.log(`${name} stopped gracefully: ${stdout}`)
        return resolve(true)
      }
      console.warn(`Graceful shutdown of ${name} failed: ${err.message}. Attempting to kill process.`) // Log error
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

module.exports = {
  startRGB,
  getRGBStatus,
  stopRGB,
}
