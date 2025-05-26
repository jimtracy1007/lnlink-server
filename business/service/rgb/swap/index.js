/**
 * RGB Asset Swap related APIs
 */
const axios = require("@business/utils/axiosInstance")

/**
 * Initialize swap maker
 * @param {object} params - Initialization parameters
 * @param {string} params.swapstring - Swap string
 * @param {string} params.payment_secret - Payment secret
 * @param {string} params.taker_pubkey - Taker's public key
 * @returns {Promise<object>} - Returns initialization result
 */
async function makerInit(params) {
  return axios.post("/makerinit", params)
}

/**
 * Execute swap maker
 * @param {object} params - Execution parameters
 * @param {string} params.swapstring - Swap string
 * @param {string} params.payment_secret - Payment secret
 * @param {string} params.taker_pubkey - Taker's public key
 * @returns {Promise<object>} - Returns execution result
 */
async function makerExecute(params) {
  return axios.post("/makerexecute", params)
}

/**
 * Swap taker
 * @param {object} params - Taker parameters
 * @param {string} params.swapstring - Swap string
 * @returns {Promise<object>} - Returns taker processing result
 */
async function taker(params) {
  return axios.post("/taker", params)
}

/**
 * List all swap records
 * @returns {Promise<object>} - Returns swap record list
 */
async function listSwaps() {
  return axios.get("/listswaps")
}

module.exports = {
  makerInit,
  makerExecute,
  taker,
  listSwaps,
}
