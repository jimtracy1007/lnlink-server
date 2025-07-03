const { getConfig } = require("@business/common/getConfig.js")
const Client = require("bitcoin-core")

const config = getConfig()
const {
  LINK_NETWORK,
  BITCOIND_RPCUSER,
  BITCOIND_RPCPASS,
  BITCOIND_RPCHOST,
} = config
const client = new Client({
  network: LINK_NETWORK,
  username: BITCOIND_RPCUSER,
  password: BITCOIND_RPCPASS,
  host: BITCOIND_RPCHOST.split(":")[0],
  port: BITCOIND_RPCHOST.split(":")[1],
})
async function sendRegtestBTC(address, amount) {
  try {
    return await client.sendToAddress(address, amount)
  }
  catch (error) {
    console.error("Error sending BTC:", error)
    throw error
  }
}

module.exports = {
  sendRegtestBTC,
}
