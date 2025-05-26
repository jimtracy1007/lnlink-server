/**
 * RGB Off-chain Payment (Lightning Network) related APIs
 */
const axios = require("@business/utils/axiosInstance")

/**
 * Create Lightning Network invoice
 * @param {object} params - Creation parameters
 * @param {number} params.amt_msat - Amount (millisatoshis)
 * @param {number} params.expiry_sec - Expiry time (seconds)
 * @param {string} params.asset_id - Asset ID (optional, for creating asset invoice)
 * @param {number} params.asset_amount - Asset amount (optional, for creating asset invoice)
 * @returns {Promise<object>} - Returns invoice creation result
 */
async function createLnInvoice(params) {
  return axios.post("/lninvoice", params)
}

/**
 * Decode Lightning Network invoice
 * @param {object} params - Decode parameters
 * @param {string} params.invoice - Lightning Network invoice string
 * @returns {Promise<object>} - Returns decoded invoice information
 */
async function decodeLnInvoice(params) {
  return axios.post("/decodelninvoice", params)
}

/**
 * Send Lightning Network payment
 * @param {object} params - Payment parameters
 * @param {string} params.invoice - Lightning Network invoice string
 * @returns {Promise<object>} - Returns payment result
 */
async function sendPayment(params) {
  return axios.post("/sendpayment", params)
}

/**
 * Check invoice status
 * @param {object} params - Query parameters
 * @param {string} params.invoice - Lightning Network invoice string
 * @returns {Promise<object>} - Returns invoice status
 */
async function getInvoiceStatus(params) {
  return axios.post("/invoicestatus", params)
}

/**
 * List all payment records
 * @returns {Promise<object>} - Returns payment record list
 */
async function listPayments() {
  return axios.get("/listpayments")
}

module.exports = {
  createLnInvoice,
  decodeLnInvoice,
  sendPayment,
  getInvoiceStatus,
  listPayments,
}
