/**
 * RGB Lightning Network Channel related APIs
 */
const axios = require("@business/utils/axiosInstance")

/**
 * Open channel
 * @param {object} params - Channel opening parameters
 * @param {string} params.peer_pubkey_and_opt_addr - Peer node public key and address, format: pubkey@host:port
 * @param {number} params.capacity_sat - Channel capacity (satoshis)
 * @param {number} params.push_msat - Push amount (millisatoshis)
 * @param {number} params.asset_amount - Asset amount
 * @param {string} params.asset_id - Asset ID
 * @param {boolean} params.public - Whether the channel is public
 * @param {boolean} params.with_anchors - Whether to use anchors
 * @param {number} params.fee_base_msat - Base fee (millisatoshis)
 * @param {number} params.fee_proportional_millionths - Proportional fee (millionths)
 * @param {string} params.temporary_channel_id - Temporary channel ID
 * @returns {Promise<object>} - Returns channel opening result
 */
async function openChannel(params) {
  return axios.post("/openchannel", params)
}

/**
 * Close channel
 * @param {object} params - Channel closing parameters
 * @param {string} params.channel_id - Channel ID
 * @param {boolean} params.force - Whether to force close
 * @returns {Promise<object>} - Returns channel closing result
 */
async function closeChannel(params) {
  return axios.post("/closechannel", params)
}

/**
 * List all channels
 * @returns {Promise<object>} - Returns channel list
 */
async function listChannels() {
  return axios.get("/listchannels")
}

module.exports = {
  openChannel,
  closeChannel,
  listChannels,
}
