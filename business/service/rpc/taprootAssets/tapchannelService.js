const { convertBuffers } = require("../../../utils/index")

function tapchannelService(client) {
  const fundChannel = (request) => {
    return new Promise((resolve, reject) => {
      client.fundChannel(request, (err, response) => {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      })
    })
  }
  /**
   * SendPaymentRequest message.
   *
   * @typedef {object} SendPaymentRequest
   * @property {Uint8Array} asset_id - The asset ID to use for the invoice.
   * @property {number} asset_amount - The asset amount to receive.
   * @property {Uint8Array} peer_pubkey - The node identity public key of the peer to ask for a quote for receiving assets and converting them from satoshis.
   * @property {object} payment_request - The full lnd invoice request to send.
   */
  const sendPayment = (request) => {
    const call = client.sendPayment(request)
    return new Promise((resolve) => {
      const ret = {
        payment_result: null,
        failure_reason: null,
        assepted_sell_order: null,
      }
      call.on("data", (response) => {
        // console.log("response", convertBuffers(response));
        if (response?.accepted_sell_order) {
          ret.assepted_sell_order = convertBuffers(
            response.accepted_sell_order,
          )
        }
        if (response?.payment_result) {
          ret.payment_result = convertBuffers(response?.payment_result)
        }
      })
      call.on("status", (status) => {
        if (status === 6) {
          ret.failure_reason = status.details
        }
      })
      call.on("error", (err) => {
        console.log("err", err?.message)
        if (err?.details.indexOf("EOF") === -1) {
          ret.failure_reason = err?.details
        }
      })
      call.on("end", () => {
        resolve(ret)
      })
    })
  }

  /**
   * AddInvoiceRequest message.
   *
   * @typedef {object} addInvoiceRequest
   * @property {Uint8Array} asset_id - The asset ID to use for the invoice.
   * @property {number} asset_amount - The asset amount to receive.
   * @property {Uint8Array} peer_pubkey - The node identity public key of the peer to ask for a quote for receiving assets and converting them from satoshis.
   * @property {object} invoice_request - The full lnd invoice request to send.
   */
  const addInvoice = (request) => {
    return new Promise((resolve, reject) => {
      client.addInvoice(request, (err, response) => {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      })
    })
  }

  const decodeAssetPayReq = (request) => {
    return new Promise((resolve, reject) => {
      client.decodeAssetPayReq(request, (err, response) => {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      })
    })
  }
  return {
    fundChannel,
    sendPayment,
    addInvoice,
    decodeAssetPayReq,
  }
}
module.exports = tapchannelService
