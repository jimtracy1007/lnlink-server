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
        data: null,
        failure_reason: null,
      };
      call.on("data", function (response) {
        ret.data = convertBuffers(response);
      });
      call.on("status", function (status) {
        if (status == 6) {
          ret.failure_reason = status.details;
        }
      });
      call.on("error", function (err) {
        console.log("err", err?.details);
        if (err?.details.indexOf("EOF") === -1) {
          reject(new Error(err?.details));
        }
      });
      call.on("end", function () {
        console.log("🚀 ~ end:", ret.data);
        if (ret.data?.payment_result?.status === "SUCCEEDED") {
          resolve(ret.data);
        }
        if (ret.data?.payment_result?.status === "FAILED") {
          reject(new Error(ret?.data?.payment_result?.failure_reason));
        }
        reject(new Error(ret?.failure_reason));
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
