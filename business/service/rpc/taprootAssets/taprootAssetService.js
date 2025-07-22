const { convertBuffers } = require("../../../utils/index")

function taprootAssetService(client) {
  const getInfo = (request) => {
    return new Promise((resolve, reject) => {
      client.getInfo(request, (err, response) => {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      })
    })
  }

  /**
   * Retrieves the list of balances.
   * @param {object} request - The request object.
   * @param {boolean} request.asset_id - The asset ID flag.
   * @param {boolean} request.group_key - The group key flag.
   * @param {Buffer} request.asset_filter - The asset filter.
   * @param {Buffer} request.group_key_filter - The group key filter.
   * @returns {Promise<object>} The response object.
   */
  const listBalances = (request) => {
    return new Promise((resolve, reject) => {
      client.listBalances(request, (err, response) => {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      })
    })
  }

  /**
   * Generates a new address.
   * @param {object} request - The request object.
   * @param {Buffer} request.asset_id - The asset ID.
   * @param {number} request.amt - The amount.
   * @param {ScriptKey} request.script_key - The script key.
   * @param {KeyDescriptor} request.internal_key - The internal key.
   * @param {Buffer} request.tapscript_sibling - The tapscript sibling.
   * @param {string} request.proof_courier_addr - The proof courier address.
   * @param {AssetVersion} request.asset_version - The asset version.
   * @param {AddrVersion} request.address_version - The address version.
   * @returns {Promise<object>} The response object.
   */
  const newAddr = (request) => {
    return new Promise((resolve, reject) => {
      client.newAddr(request, (err, response) => {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      })
    })
  }

  /**
   * DecodeAddr decode a Taproot Asset address into a partial asset message that
   * represents the asset it wants to receive.
   * @param {object} request - The request object.
   * @param {string} request.addr - The address.
   * @returns {Promise<object>} The response object.
   */
  const decodeAddr = (request) => {
    return new Promise((resolve, reject) => {
      client.decodeAddr(request, (err, response) => {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      })
    })
  }

  /**
   * Sends an asset.
   * @param {object} request - The request object.
   * @param {string} request.tap_addrs - The tap addresses.
   * @param {number} request.fee_rate - The fee rate.
   * @returns {Promise<AssetTransfer>} The response object.
   */
  const sendAsset = (request) => {
    return new Promise((resolve, reject) => {
      client.sendAsset(request, (err, response) => {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      })
    })
  }

  const listAssets = (request) => {
    return new Promise((resolve, reject) => {
      client.listAssets(request, (err, response) => {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      })
    })
  }

  const fetchAssetMeta = (request) => {
    return new Promise((resolve, reject) => {
      client.fetchAssetMeta(request, (err, response) => {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      })
    })
  }

  const listUtxos = (request) => {
    return new Promise((resolve, reject) => {
      client.listUtxos(request, (err, response) => {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      })
    })
  }

  return {
    getInfo,
    listBalances,
    newAddr,
    decodeAddr,
    sendAsset,
    listAssets,
    fetchAssetMeta,
    listUtxos,
  }
}
module.exports = taprootAssetService
