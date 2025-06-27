const { RgbApiClient } = require("rgb-api-sdk")

const rgbClient = new RgbApiClient({
  baseUrl: "http://127.0.0.1:3001",
})

async function main() {
  const ret = await rgbClient.node.getNodeState()
  console.log("🚀 ~ main ~ ret:", ret)
}

main()
