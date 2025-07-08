/* const net = require("node:net")
function isPortAvailable(port) {
  return new Promise((resolve) => {
    const server = net.createServer()
    server.listen(port, () => {
      server.once("close", () => {
        resolve(true)
      })
      server.close()
    })
    server.on("error", () => {
      resolve(false)
    })
  })
}
async function test() {
  const port = 3001
  const available = await isPortAvailable(port)
  console.log(available)
}
test() */
const ports = [50001, 18332, 28332, 28333, 9736, 9737, 10010, 10009, 3000]
// 使用nc -vz 34.84.252.57 查看ports端口是否开放,找出没开放的
const { spawn } = require("node:child_process")

async function checkPorts(host, ports) {
  const results = []

  for (const port of ports) {
    try {
      const status = await new Promise((resolve) => {
        const ncProcess = spawn("nc", ["-vz", host, port], { timeout: 1000 }) // 使用spawn内置超时
        let stdout = ""
        let stderr = ""

        ncProcess.stdout.on("data", (data) => {
          stdout += data.toString()
        })

        ncProcess.stderr.on("data", (data) => {
          stderr += data.toString()
        })

        ncProcess.on("close", (code, signal) => {
          if (code === 0) {
            resolve({
              port,
              status: "open",
              output: stdout.trim(),
            })
          }
          else if (signal === "SIGTERM") {
            // Process was killed due to timeout
            resolve({
              port,
              status: "closed",
              error: "Operation timed out",
            })
          }
          else {
            // nc exits with non-zero code for closed ports or connection issues
            if (stderr.includes("Connection refused") || stderr.includes("Operation timed out") || stderr.includes("No route to host")) {
              resolve({
                port,
                status: "closed",
                error: stderr.trim(),
              })
            }
            else {
              // General error or unexpected exit code
              resolve({
                port,
                status: "error",
                error: stderr.trim() || `Exit code: ${code}`,
              })
            }
          }
        })

        ncProcess.on("error", (err) => {
          // Handle errors like 'command not found' or permissions issues
          resolve({
            port,
            status: "error",
            error: err.message,
          })
        })
      })
      results.push(status)
    }
    catch (err) {
      results.push({
        port,
        status: "error",
        error: err.message,
      })
    }
  }

  return results
}

async function findClosedPorts() {
  const host = "34.84.252.57"
  console.log(`正在检查 ${host} 的端口状态...`)

  const results = await checkPorts(host, ports)

  console.log("\n端口检查结果:")
  results.forEach((result) => {
    const status = result.status === "open" ? "✅ 开放" : "❌ 关闭"
    console.log(`端口 ${result.port}: ${status}`)
  })

  const closedPorts = results.filter(result => result.status === "closed")
  if (closedPorts.length > 0) {
    console.log("\n未开放的端口:")
    closedPorts.forEach((result) => {
      console.log(`- 端口 ${result.port}`)
    })
  }
  else {
    console.log("\n所有端口都已开放")
  }

  return closedPorts
}

async function main() {
  const closedPorts = await findClosedPorts()
  console.log(closedPorts)
}
main()
