const net = require("node:net")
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
  const port = 5432
  const available = await isPortAvailable(port)
  console.log(available)
}
test()
