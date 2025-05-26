/**
 * RGB Asset related APIs
 */
const axios = require("@business/utils/axiosInstance")

/**
 * Issue CFA type asset
 * @param {object} params - Asset issuance parameters
 * @param {Array<number>} params.amounts - Asset amount list
 * @param {string} params.name - Asset name
 * @param {string} params.details - Asset details
 * @param {number} params.precision - Asset precision
 * @returns {Promise<object>} - Returns asset issuance result
 */
async function issueAssetCfa(params) {
  return axios.post("/issueassetcfa", params)
}

/**
 * Issue NIA type asset
 * @param {object} params - Asset issuance parameters
 * @param {Array<number>} params.amounts - Asset amount list
 * @param {string} params.name - Asset name
 * @param {string} params.ticker - Asset ticker
 * @param {number} params.precision - Asset precision
 * @returns {Promise<object>} - Returns asset issuance result
 */
async function issueAssetNia(params) {
  return axios.post("/issueassetnia", params)
}

/**
 * Issue UDA type asset
 * @param {object} params - Asset issuance parameters
 * @param {string} params.ticker - Asset ticker
 * @param {string} params.name - Asset name
 * @param {Array<number>} params.amounts - Asset amount list
 * @param {number} params.precision - Asset precision
 * @param {Array<string>} params.attachments_file_digests - Attachment file digest list
 * @returns {Promise<object>} - Returns asset issuance result
 */
async function issueAssetUda(params) {
  return axios.post("/issueassetuda", params)
}

/**
 * Get asset balance
 * @param {object} params - Query parameters
 * @param {string} params.asset_id - Asset ID
 * @returns {Promise<object>} - Returns asset balance information
 */
async function getAssetBalance(params) {
  return axios.post("/assetbalance", params)
}

/**
 * Get asset metadata
 * @param {object} params - Query parameters
 * @param {string} params.asset_id - Asset ID
 * @returns {Promise<object>} - Returns asset metadata information
 */
async function getAssetMetadata(params) {
  return axios.post("/assetmetadata", params)
}

/**
 * List all assets
 * @param {object} params - Query parameters
 * @param {Array<string>} params.filter_asset_schemas - Asset type filter list
 * @returns {Promise<object>} - Returns asset list
 */
async function listAssets(params = { filter_asset_schemas: [] }) {
  return axios.post("/listassets", params)
}

/**
 * Send RGB asset (on-chain)
 * @param {object} params - Send parameters
 * @returns {Promise<object>} - Returns send result
 */
async function sendAsset(params) {
  return axios.post("/sendasset", params)
}

/**
 * Create RGB invoice (for receiving assets)
 * @param {object} params - Creation parameters
 * @returns {Promise<object>} - Returns RGB invoice
 */
async function createRgbInvoice(params) {
  return axios.post("/rgbinvoice", params)
}

/**
 * Decode RGB invoice
 * @param {object} params - Decode parameters
 * @param {string} params.invoice - RGB invoice string
 * @returns {Promise<object>} - Returns decoded RGB invoice information
 */
async function decodeRgbInvoice(params) {
  return axios.post("/decodergbinvoice", params)
}

module.exports = {
  issueAssetCfa,
  issueAssetNia,
  issueAssetUda,
  getAssetBalance,
  getAssetMetadata,
  listAssets,
  sendAsset,
  createRgbInvoice,
  decodeRgbInvoice,
}
