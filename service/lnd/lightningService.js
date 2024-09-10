
const { convertBuffers, convertHexObjToBase64Obj } = require('../../utils/index')
const lightningService = (client) => {
  /**
   * AddInvoice attempts to add a new invoice to the invoice database. Any duplicated invoices are rejected, therefore all invoices must have a unique payment preimage.
   * @param {import('./lightning.d.ts').Invoice} invoice - The invoice to be added.
   * @example
   * const invoice = {memo:'test',value:1000}
   * await addInvoice(invoice)
   * @returns {Promise<Object>} A promise that resolves with the added invoice.
   */
  const addInvoice = (invoice) => {
    return new Promise((resolve, reject) => {
      client.addInvoice(invoice, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }

  /**
   * Retrieves a list of invoices.
   * @param {Object} listInvoicesRequest - The request object for listing invoices. 
   * @param {boolean} listInvoicesRequest.pending_only - Whether to retrieve only pending invoices.
   * @param {number} listInvoicesRequest.index_offset - The index offset.
   * @param {number} listInvoicesRequest.num_max_invoices - The maximum number of invoices.
   * @param {boolean} listInvoicesRequest.reversed - Whether to return the invoices in reverse order.
   * @param {number} listInvoicesRequest.creation_date_start - The start date for invoice creation.
   * @param {number} listInvoicesRequest.creation_date_end - The end date for invoice creation.
   * @returns {Promise<Object>} - A promise that resolves to an object containing the list of invoices.
   */
  const listInvoices = (listInvoicesRequest) => {
    const request = listInvoicesRequest || {}
    return new Promise((resolve, reject) => {
      client.listInvoices(request, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }

  /**
   * Generates a new address.
   *
   * @param {Object} options - The options for generating a new address.
   * @param {number} options.type - The type of the address. Valid values are:
   *   - 0: WITNESS_PUBKEY_HASH
   *   - 1: NESTED_PUBKEY_HASH
   *   - 2: UNUSED_WITNESS_PUBKEY_HASH
   *   - 3: UNUSED_NESTED_PUBKEY_HASH
   *   - 4: TAPROOT_PUBKEY
   *   - 5: UNUSED_TAPROOT_PUBKEY
   * @param {string} [options.account] - The name of the account to generate a new address for. If empty, the default wallet account is used.
   * @returns {Promise<Object>} A promise that resolves with the generated address.
   */
  const newAddress = ({ type = 0, account }) => {
    return new Promise((resolve, reject) => {
      client.newAddress({ type, account }, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }
  /**
   * Decodes a payment request.
   *
  * @param {string} payReq - The payment request to decode.
  * @example
  * const payReq = 'lnbc1234567890...'
  * decodePayReq(payReq)
  *   .then(decoded => {
  *     console.log(decoded);
  *   })
  *   .catch(error => {
  *     console.error(error);
  *   });
   * @returns {Promise<Object>} A promise that resolves with the decoded payment request.
   */
  const decodePayReq = ({ pay_req }) => {
    let request = { pay_req }
    return new Promise((resolve, reject) => {
      client.decodePayReq(request, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }
  /**
   * Looks up an invoice by its r_hash.
   *
   * @param {string} r_hash - The r_hash of the invoice.
   * @returns {Promise<Object>} A promise that resolves with the invoice object.
   */
  const lookupInvoice = ({ r_hash }) => {
    let request = convertHexObjToBase64Obj({ r_hash: r_hash })
    return new Promise((resolve, reject) => {
      client.lookupInvoice(request, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }
  /**
   * Retrieves information about the Lightning Network node.
  * @returns {Promise<import('./lightning.d.ts').GetInfoResponse>} A promise that resolves to the information GetInfoResponse.
   */
  const getInfo = () => {
    let request = {}
    return new Promise((resolve, reject) => {
      client.getInfo(request, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }

  const getNodeInfo = (nodeInfoRequest) => {

    return new Promise((resolve, reject) => {
      client.getNodeInfo(nodeInfoRequest, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }
  /**
   * Retrieves the channel balance.
   * @returns {Promise<Object>} A promise that resolves to the channel balance.
   */
  const channelBalance = () => {
    let request = {}
    return new Promise((resolve, reject) => {
      client.channelBalance(request, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }
  /**
   * Retrieves the wallet balance.
   * @returns {Promise<Object>} A promise that resolves to the wallet balance object.
   */
  const walletBalance = () => {
    let request = {}
    return new Promise((resolve, reject) => {
      client.walletBalance(request, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }
  /**
   * ListChannels returns a description of all the open channels that this node is a participant in
   *
   * @param {Object} options - The options for filtering the channels.
   * @param {boolean} [options.active_only=true] - Whether to include only active channels.
   * @param {boolean} [options.inactive_only=false] - Whether to include only inactive channels.
   * @param {boolean} [options.public_only=false] - Whether to include only public channels.
   * @param {boolean} [options.private_only=false] - Whether to include only private channels.
   * @param {string|null} [options.peer=null] - Filters the response for channels with a target peer's pubkey. If peer is empty, all channels will be returned..
   * @param {boolean} [options.peer_alias_lookup=false] - Whether to perform a peer alias lookup.
   * @returns {Promise<Array<Object>>} A promise that resolves with an array of channel objects.
   * @throws {Error} If an error occurs while retrieving the channels.
   */
  const listChannels = ({
    active_only = false,
    inactive_only = false,
    public_only = false,
    private_only = false,
    peer = null,
    peer_alias_lookup = false,
  }) => {
    let request = { active_only, inactive_only, public_only, private_only, peer, peer_alias_lookup }
    return new Promise((resolve, reject) => {
      client.listChannels(request, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }
  /**
   * Retrieves channel information for a given channel ID.
   * @param {Object} chanInfoRequest - The channel ID.
   * @returns {Promise<Object>} - A promise that resolves with the channel information.
   */
  const getChanInfo = (chanInfoRequest = { chan_id: chanId }) => {
    let request = chanInfoRequest
    return new Promise((resolve, reject) => {
      client.getChanInfo(request, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }
  /**
   * Retrieves a list of payments.
   *
   * @param {Object} listPaymentsRequest - The request object for listing payments.
   * @param {boolean} listPaymentsRequest.include_incomplete - Whether to include incomplete payments. Default is true.
   * @param {number} listPaymentsRequest.index_offset - The index offset for pagination. Default is 0.
   * @param {number} listPaymentsRequest.max_payments - The maximum number of payments to retrieve. Default is 20.
   * @param {boolean} listPaymentsRequest.reversed - Whether to retrieve payments in reversed order. Default is false.
   * @param {boolean} listPaymentsRequest.count_total_payments - Whether to count the total number of payments. Default is true.
   * @param {number} listPaymentsRequest.creation_date_start - The start date for filtering payments. Default is 10 seconds ago.
   * @returns {Promise<Array<Object>>} - A promise that resolves to an array of payment objects.
   */
  const listPayments = (listPaymentsRequest) => {

    return new Promise((resolve, reject) => {
      client.listPayments(listPaymentsRequest, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })

  }

  /**
   * Sends a payment synchronously.
   *
   * @param {import('./lightning.d.ts').SendRequest} paymentRequest - The payment request.
   * @example
   * const paymentRequest = {
   *  payment_request: 'lnbc1234567890...'
   * }
   * await sendPaymentSync(paymentRequest)
   * @returns {Promise<Object>} - A promise that resolves with the response object.
   */
  const sendPaymentSync = (paymentRequest) => {
    return new Promise((resolve, reject) => {
      client.sendPaymentSync(paymentRequest, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }

  /**
   * Closes a channel.
   *
   * @param {Object} options - The options for closing the channel.
   * @param {string} options.channel_point_str - The channel point string in the format "funding_txid:output_index".
   * @returns {Promise<Object>} A promise that resolves with the result of closing the channel.
   */
  const closeChannel = ({ channel_point_str, force = false, no_wait = false, delivery_address, sat_per_vbyte, target_conf }) => {
    const [funding_txid_str, output_index] = channel_point_str.split(':')
    let request = { channel_point: { funding_txid_str, output_index: parseInt(output_index) }, force, no_wait }
    if (sat_per_vbyte & !force) {
      request.sat_per_vbyte = sat_per_vbyte
    }
    if (delivery_address && delivery_address !== 'undefined') {
      request.delivery_address = delivery_address
    }
    if (target_conf) {
      request.target_conf = target_conf
    }
    request.force = !!force
    const call = client.closeChannel(request)
    return new Promise((resolve, reject) => {
      let ret = {
        code: -1,
        message: '',
        data: null
      }
      call.on('data', function (response) {

        ret.data = convertBuffers(response)
        if (response.update === 'close_instant') {
          ret.code = 0
          ret.message = 'success'
          resolve(ret.data)
        }
      })
      call.on('status', function (status) {
        //console.log("🚀 ~ status:", status)
        if (status.code === 0) {
          ret.code = 0
          ret.message = 'success'
        }
      })
      call.on('error', function (err) {
        //console.log("🚀 ~ err:", err.message)
        ret.code = err.code
        ret.message = err.message
        reject(err)

      })
      call.on('end', function () {
        //console.log('end--->', 'close end--->')
        if (ret.code === 0) {
          resolve(ret.data)
        } else {
          reject(ret.message)
        }
      })
    })
  }

  const connectPeer = (connectPeerRequest) => {
    //const request = convertHexObjToBase64Obj(connectPeerRequest)
    return new Promise((resolve, reject) => {
      client.connectPeer(connectPeerRequest, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }
  const listPeers = ({ latest_error = false }) => {
    //const request = convertHexObjToBase64Obj(connectPeerRequest)
    return new Promise((resolve, reject) => {
      client.listPeers({
        latest_error: latest_error
      }, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }


  /**
   * Opens a channel synchronously.
   *
   * @param {import('./lightning').OpenChannelRequest} openChannelRequest - The request object for opening a channel.
   * @example
   * const openChannelRequest = {node_pubkey:'033bd7f4cc2269e91792c5f7b25c183f7d52c19b8e1a1da2bc936742a18b231985', local_funding_amount:300000}
   * await openChannelSync(openChannelRequest)
   * @returns {Promise<Object>} - A promise that resolves with the response object.
   */
  const openChannelSync = (openChannelRequest) => {
    const request = convertHexObjToBase64Obj(openChannelRequest)
    return new Promise((resolve, reject) => {
      client.openChannelSync(request, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }
  const openChannel = (openChannelRequest) => {
    //const request = convertHexObjToBase64Obj(openChannelRequest)
    return client.openChannel(openChannelRequest)
  }

  const estimateFee = (estimateFeeRequest) => {
    const request = convertHexObjToBase64Obj(estimateFeeRequest)
    return new Promise((resolve, reject) => {
      client.estimateFee(request, function (err, response) {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      });
    })
  }

  /**
   * Retrieves information about pending channels.
   *
   * @param {Object} request - The request object.
   * @param {boolean} request.include_raw_tx - Whether to include raw transaction details.
   * @returns {Promise<Object>} - A promise that resolves with the response object containing information about pending channels.
   */
  const pendingChannels = (request = { include_raw_tx: true }) => {

    return new Promise((resolve, reject) => {
      client.pendingChannels(request, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }

  const closedChannels = (request = { include_raw_tx: true }) => {
    return new Promise((resolve, reject) => {
      client.closedChannels(request, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }

  /**
   * Opens multiple channels in batch.
   *
   * @param {import('./lightning').BatchOpenChannelRequest} batchOpenChannelRequest - The request object for batch opening channels.
   * @returns {Promise<import('./lightning').BatchOpenChannelResponse>} - A promise that resolves with the response object.
   */
  const batchOpenChannel = (batchOpenChannelRequest) => {
    const request = convertHexObjToBase64Obj(batchOpenChannelRequest)
    return new Promise((resolve, reject) => {
      client.batchOpenChannel(request, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }
  /**
   * ListPermissions lists all RPC method URIs and their required macaroon permissions to access them.
   *
   * @returns {Promise<import('./lightning').ListPermissionsResponse>} - A promise that resolves with the response object.
   */
  const listPermissions = () => {
    return new Promise((resolve, reject) => {
      client.listPermissions({}, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }

  const getTransactions = () => {
    return new Promise((resolve, reject) => {
      client.getTransactions({}, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }
  /**
   * bakeMacarnoon allows the creation of a new macaroon with custom read and write permissions. No first-party caveats are added since this can be done offline.
   *
   * @param {import('./lightning').BakeMacaroonRequest} bakeMacaroonRequest - The request object for batch opening channels.
   * @returns {Promise<import('./lightning').BakeMacaroonResponse>} - A promise that resolves with the response object.
   */
  const bakeMacaroon = (bakeMacaroonRequest) => {
    return new Promise((resolve, reject) => {
      client.bakeMacaroon(bakeMacaroonRequest, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(response)
      });
    })
  }

  const stopDaemon = () => {
    return new Promise((resolve, reject) => {
      client.stopDaemon({}, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }
  const signMessage = (request) => {
    return new Promise((resolve, reject) => {
      client.signMessage(request, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }

  const verifyMessage = (request) => {
    return new Promise((resolve, reject) => {
      client.verifyMessage(request, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }

  const sendCoins = (request) => {
    return new Promise((resolve, reject) => {
      client.sendCoins(request, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }

  const fundingStateStep = (request) => {
    return new Promise((resolve, reject) => {
      client.fundingStateStep(request, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(convertBuffers(response))
      });
    })
  }

  const exportAllChannelBackups = () => {
    return new Promise((resolve, reject) => {
      client.exportAllChannelBackups({}, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(response)
      });
    })
  }
  const restoreChannelBackups = (request) => {
    return new Promise((resolve, reject) => {
      client.restoreChannelBackups(request, function (err, response) {
        if (err) {
          reject(err)
          return
        }
        resolve(response)
      });
    })
  }

  const listMacaroonIDs = () => {
    return new Promise((resolve, reject) => {
      client.listMacaroonIDs({}, function (err, response) {
        if (err) {
          reject(err)
        }
        resolve(response)
      });
    })
  }
  const subscribeInvoices = (request) => {
    return client.subscribeInvoices(request)
  }
  const subscribeTransactions = (request) => {
    return client.subscribeTransactions(request)
  }
  return {
    addInvoice,
    listInvoices,
    newAddress,
    decodePayReq,
    listPayments,
    sendPaymentSync,
    lookupInvoice,
    getInfo,
    getNodeInfo,
    channelBalance,
    walletBalance,
    listChannels,
    getChanInfo,
    estimateFee,
    closeChannel,
    openChannel,
    openChannelSync,
    connectPeer,
    listPeers,
    batchOpenChannel,
    pendingChannels,
    closedChannels,
    bakeMacaroon,
    listPermissions,
    stopDaemon,
    getTransactions,
    signMessage,
    verifyMessage,
    sendCoins,
    fundingStateStep,
    exportAllChannelBackups,
    restoreChannelBackups,
    listMacaroonIDs,
    subscribeInvoices,
    subscribeTransactions
  }

}
module.exports = lightningService