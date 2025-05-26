/**
 * RGB Node Management related APIs
 */
const axios = require("@business/utils/axiosInstance")

/**
 * Initialize node (generate seed)
 * @param {string} password - Node password
 * @returns {Promise<object>} - Returns initialization result, including mnemonic
 */
async function initNode(password) {
  return axios.post("/init", { password })
}

/**
 * Unlock node
 * @param {object} params - Node unlock parameters
 * @param {string} params.password - Node password
 * @param {string} params.bitcoind_rpc_username - Bitcoin RPC username
 * @param {string} params.bitcoind_rpc_password - Bitcoin RPC password
 * @param {string} params.bitcoind_rpc_host - Bitcoin RPC host address
 * @param {number} params.bitcoind_rpc_port - Bitcoin RPC port
 * @param {string} params.indexer_url - Indexer URL
 * @param {string} params.proxy_endpoint - Proxy endpoint
 * @param {Array<string>} params.announce_addresses - Announce addresses
 * @param {string} params.announce_alias - Node alias
 * @returns {Promise<object>} - Returns unlock result
 */
async function unlockNode(params) {
  return axios.post("/unlock", params)
}

/**
 * Get node information
 * @returns {Promise<object>} - Returns node information
 */
async function getNodeInfo() {
  return axios.get("/nodeinfo")
}

/**
 * Get network information
 * @returns {Promise<object>} - Returns network information
 */
async function getNetworkInfo() {
  return axios.get("/networkinfo")
}

/**
 * Connect to peer node
 * @param {object} params - Connection parameters
 * @param {string} params.peer_pubkey_and_addr - Peer node public key and address, format: pubkey@host:port
 * @returns {Promise<object>} - Returns connection result
 */
async function connectPeer(params) {
  return axios.post("/connectpeer", params)
}

/**
 * List all peer nodes
 * @returns {Promise<object>} - Returns peer node list
 */
async function listPeers() {
  return axios.get("/listpeers")
}

/**
 * Check proxy endpoint
 * @param {object} params - Parameters
 * @param {string} params.proxy_endpoint - Proxy endpoint URL
 * @returns {Promise<object>} - Returns check result
 */
async function checkProxyEndpoint(params) {
  return axios.post("/checkproxyendpoint", params)
}

/**
 * Sign message
 * @param {object} params - Parameters
 * @param {string} params.message - Message to sign
 * @returns {Promise<object>} - Returns signature result
 */
async function signMessage(params) {
  return axios.post("/signmessage", params)
}

module.exports = {
  initNode,
  unlockNode,
  getNodeInfo,
  getNetworkInfo,
  connectPeer,
  listPeers,
  checkProxyEndpoint,
  signMessage,
}
