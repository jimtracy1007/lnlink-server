const { convertBuffers } = require("../../utils/index");
const tapchannelService = (client) => {
  const fundChannel = (request) => {
    return new Promise((resolve, reject) => {
      client.fundChannel(request, function (err, response) {
        if (err) {
          reject(err);
        }
        resolve(convertBuffers(response));
      });
    });
  };
  /**
   * SendPaymentRequest message.
   *
   * @typedef {Object} SendPaymentRequest
   * @property {Uint8Array} asset_id - The asset ID to use for the invoice.
   * @property {number} asset_amount - The asset amount to receive.
   * @property {Uint8Array} peer_pubkey - The node identity public key of the peer to ask for a quote for receiving assets and converting them from satoshis.
   * @property {Object} payment_request - The full lnd invoice request to send.
   */
  const sendPayment = (request) => {
    const call = client.sendPayment(request);
    return new Promise((resolve, reject) => {
      let ret = {
        payment_result: null,
        failure_reason: null,
        assepted_sell_order: null,
      };
      call.on("data", function (response) {
        //console.log("response", convertBuffers(response));
        if (response?.accepted_sell_order) {
          ret.assepted_sell_order = convertBuffers(
            response.accepted_sell_order
          );
        }
        if (response?.payment_result) {
          ret.payment_result = convertBuffers(response?.payment_result);
        }
      });
      call.on("status", function (status) {
        if (status == 6) {
          ret.failure_reason = status.details;
        }
      });
      call.on("error", function (err) {
        console.log("err", err?.message);
        if (err?.details.indexOf("EOF") === -1) {
          ret.failure_reason = err?.details;
        }
      });
      call.on("end", function () {
        resolve(ret);
      });
    });
  };

  /**
   * AddInvoiceRequest message.
   *
   * @typedef {Object} addInvoiceRequest
   * @property {Uint8Array} asset_id - The asset ID to use for the invoice.
   * @property {number} asset_amount - The asset amount to receive.
   * @property {Uint8Array} peer_pubkey - The node identity public key of the peer to ask for a quote for receiving assets and converting them from satoshis.
   * @property {Object} invoice_request - The full lnd invoice request to send.
   */
  const addInvoice = (request) => {
    return new Promise((resolve, reject) => {
      client.addInvoice(request, function (err, response) {
        if (err) {
          reject(err);
        }
        resolve(convertBuffers(response));
      });
    });
  };

  return {
    fundChannel,
    sendPayment,
    addInvoice,
  };
};
module.exports = tapchannelService;
