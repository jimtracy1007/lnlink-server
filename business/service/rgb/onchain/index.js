/**
 * RGB On-chain Operations related APIs
 */
const axios = require("@business/utils/axiosInstance")

/**
 * Get Bitcoin address
 * @returns {Promise<object>} - Returns Bitcoin address
 */
async function getBitcoinAddress() {
  return axios.post("/address", {})
}

/**
 * Get Bitcoin balance
 * @param {object} params - Query parameters
 * @param {boolean} params.skip_sync - Whether to skip sync
 * @returns {Promise<object>} - Returns Bitcoin balance
 */
async function getBitcoinBalance(params = { skip_sync: false }) {
  return axios.post("/btcbalance", params)
}

/**
 * Create UTXOs
 * @param {object} params - Creation parameters
 * @param {boolean} params.up_to - Whether to supplement to a specified number
 * @param {number} params.num - Number of UTXOs
 * @param {number} params.size - UTXO amount size (satoshis)
 * @param {number} params.fee_rate - Fee rate (satoshis/byte)
 * @param {boolean} params.skip_sync - Whether to skip sync
 * @returns {Promise<object>} - Returns creation result
 */
async function createUtxos(params) {
  return axios.post("/createutxos", params)
}

/**
 * Send Bitcoin
 * @param {object} params - Send parameters
 * @param {string} params.address - Destination address
 * @param {number} params.amount_sat - Amount (satoshis)
 * @param {number} params.fee_rate - Fee rate (satoshis/byte)
 * @returns {Promise<object>} - Returns send result
 */
async function sendBitcoin(params) {
  return axios.post("/sendbtc", params)
}

/**
 * List transaction records
 * @param {object} params - Query parameters
 * @param {boolean} params.skip_sync - Whether to skip sync
 * @returns {Promise<object>} - Returns transaction record list
 */
async function listTransactions(params = { skip_sync: false }) {
  return axios.post("/listtransactions", params)
}

module.exports = {
  getBitcoinAddress,
  getBitcoinBalance,
  createUtxos,
  sendBitcoin,
  listTransactions,
}
