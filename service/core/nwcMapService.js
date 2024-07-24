const { getLightningService } = require('../common/index')
const { NWC_PERMISSIONS } = require('../../constants/index.js')
const Decimal = require('decimal.js')
const combineResult = ({ result_type, result = {}, error }) => {
    const ret = {
        result_type,
    }
    if (error) {
        ret.error = error
    } else {
        ret.result = result
    }
    return ret
}

const nwcMethodMap = () => {
    return {
        get_info: async (params = {}) => {
            const lightningService = getLightningService();
            let error = null;
            const nodeInfo = await lightningService.getInfo().catch(e => {
                error = {
                    "code": "INTERNAL",
                    "message": e.message
                }
            });
            if (error) {
                return combineResult({ result_type: 'get_info', error })
            }
            if (nodeInfo) {
                const result = {
                    alias: nodeInfo.alias,
                    color: nodeInfo.color,
                    pubkey: nodeInfo.identity_pubkey,
                    network: nodeInfo.chains?.[0]?.network,
                    block_height: nodeInfo.block_height,
                    block_hash: nodeInfo.block_hash,
                    methods: NWC_PERMISSIONS
                }
                return combineResult({ result_type: 'get_info', result })
            }

            return combineResult({ result_type: 'get_info', error: { "code": "INTERNAL", "message": "getInfo error" } })
        },
        get_balance: async (params = {}) => {
            //msats
            try {
                const lightningService = getLightningService();
                const channelListRet = await lightningService.listChannels({});

                let balance = 0;
                const activeChannelList = channelListRet?.channels?.filter(item => item.active === true)

                activeChannelList.forEach(channel => {
                    balance += (channel.local_balance - channel.local_chan_reserve_sat)
                })

                const msatsBalance = balance * 1000

                return combineResult({
                    result_type: 'get_balance', result: {
                        //msats
                        balance: msatsBalance
                    }
                })
            } catch (e) {
                return combineResult({ result_type: 'make_invoice', error: { "code": "INTERNAL", "message": e.message } })
            }


        },
        make_invoice: async (params = {}) => {
            const { amount } = params;
            if (!amount) {
                return combineResult({ result_type: 'make_invoice', error: { "code": "BAD_REQUEST", "message": "amount is required" } })
            }
            const lightningService = getLightningService();
            const invoice = await lightningService.addInvoice({
                value: new Decimal(amount).div(1000).toNumber()
            }).catch(e => {
                return combineResult({ result_type: 'make_invoice', error: { "code": "INTERNAL", "message": e.message } })
            })
            if (invoice) {
                return combineResult({ result_type: 'make_invoice', result: { invoice: invoice.payment_request } })
            }
            return combineResult({ result_type: 'make_invoice', error: { "code": "INTERNAL", "message": "addInvoice error" } })
        },
        pay_invoice: async (params = {}) => {
            const { invoice } = params;
            try {
                if (!invoice) {
                    return combineResult({ result_type: 'pay_invoice', error: { "code": "BAD_REQUEST", "message": "invoice is required" } })
                }
                const lightningService = getLightningService();
                const payment = await lightningService.sendPaymentSync({
                    payment_request: invoice
                })

                if (payment?.payment_preimage) {
                    return combineResult({ result_type: 'pay_invoice', result: { preimage: payment?.payment_preimage, payment_hash: payment?.payment_hash } })
                }
            } catch (e) {
                return combineResult({ result_type: 'pay_invoice', error: { "code": "PAYMENT_FAILED", "message": e.message } })
            }

        },
        lookup_invoice: async (params = {}) => {
            try {
                const { payment_hash } = params
                const lightningService = getLightningService();

                const retInvoice = await lightningService.lookupInvoice({ r_hash: payment_hash })
                //console.log("🚀 ~ lookup_invoice: ~ retInvoice:", retInvoice)
                if (!retInvoice) {
                    throw new Error('invoice not found')
                }
                if (retInvoice) {
                    const result = {
                        "type": retInvoice.payment_request ? 'incoming' : 'outgoing', // "incoming" for invoices, "outgoing" for payments
                        "invoice": retInvoice.payment_request, // encoded invoice, optional
                        "description": retInvoice.memo, // invoice's description, optional
                        "description_hash": retInvoice.description_hash, // invoice's description hash, optional
                        "preimage": retInvoice.r_preimage, // payment's preimage, optional if unpaid
                        "payment_hash": retInvoice.description_hash,// Payment hash for the payment
                        "amount": retInvoice.value_msat, // value in msats
                        "fees_paid": '', // value in msats
                        "created_at": retInvoice.creation_date, // invoice/payment creation time
                        "expires_at": '', // invoice expiration time, optional if not applicable
                        "settled_at": Number(retInvoice.settle_date) > 0 ? retInvoice.settle_date : '', // invoice/payment settlement time, optional if unpaid
                        "metadata": {}
                    }
                    return combineResult({ result_type: 'lookup_invoice', result })
                }

            } catch (e) {
                return combineResult({ result_type: 'lookup_invoice', error: { "code": "INTERNAL", "message": e.message } })
            }

        },
        list_transactions: async (params = {}) => {
            const { from, until, limit, offset = 0, unpaid, type } = params;
            //console.log('params', params)
            try {
                const lightningService = getLightningService();
                const getInvoices = async () => {
                    const retInvoice = await lightningService.listInvoices({
                        num_max_invoices: limit,
                        index_offset: from,
                        pending_only: unpaid,
                        creation_date_start: from,
                        creation_date_end: until,
                    })
                    const transactions = retInvoice.invoices.filter(item => item.state === 1).map(item => ({
                        "type": "incoming",
                        "invoice": item.payment_request,
                        "description": item.memo,
                        "description_hash": item.description_hash,
                        "preimage": item.r_preimage,
                        "payment_hash": item.r_hash,
                        "amount": item.value_msat,
                        "fees_paid": '',
                        "created_at": item.creation_date,
                        "expires_at": '',
                        "settled_at": Number(item.settle_date) > 0 ? item.settle_date : 0,
                        "metadata": {}
                    }))
                    return transactions
                }
                const getPayments = async () => {
                    const retPayments = await lightningService.listPayments({
                        max_payments: limit,
                        index_offset: offset,
                        include_incomplete: unpaid,
                        creation_date_start: from,
                        creation_date_end: until,
                    })
                    //const state = retPayments.payments.map(item => item.status)
                    //console.log("🚀 ~ getPayments ~ state:", state)
                    const transactions = retPayments.payments.map(item => ({
                        "type": "outgoing",
                        "invoice": item.payment_request,
                        "description": '',
                        "description_hash": '',
                        "preimage": item.payment_preimage,
                        "payment_hash": item.payment_hash,
                        "amount": item.value_msat,
                        "fees_paid": item.fee_msat,
                        "created_at": item.creation_time_ns ? parseInt(item.creation_time_ns / 1000000000) : '',
                        "expires_at": '',
                        "settled_at": item.creation_time_ns ? parseInt(item.creation_time_ns / 1000000000) : '',
                        "metadata": {}
                    }))
                    return transactions
                }
                if (type === 'incoming') {
                    const transactions = await getInvoices();
                    transactions.sort((a, b) => b.created_at - a.created_at)
                    return combineResult({ result_type: 'list_transactions', result: { transactions } })
                }
                if (type === 'outgoing') {
                    const transactions = await getPayments();
                    transactions.sort((a, b) => b.created_at - a.created_at)
                    return combineResult({ result_type: 'list_transactions', result: { transactions } })
                }
                if (!type) {
                    const invoices = await getInvoices();
                    const payments = await getPayments();
                    const transactions = [...invoices, ...payments]
                    transactions.sort((a, b) => b.created_at - a.created_at)
                    return combineResult({ result_type: 'list_transactions', result: { transactions: transactions } })
                }
            }
            catch (e) {
                return {
                    result_type: 'list_transactions',
                    error: { "code": "INTERNAL", "message": e.message }
                }
            }

        },
        sign_message: async (params = {}) => {
            try {
                const msg = params.msg
                if (!msg) {
                    throw new Error('msg is required')
                }
                const lightningService = getLightningService();
                const signRet = await lightningService.signMessage({
                    msg: Buffer.from(msg),
                })
                return combineResult({
                    result_type: 'sign_message',
                    result: {
                        signature: signRet.signature
                    }
                })
            } catch (e) {
                return combineResult({ result_type: 'sign_message', error: { "code": "INTERNAL", "message": e.message } })
            }

        },
        verify_message: async (params = {}) => {
            try {
                const { msg, signature } = params;
                if (!msg) {
                    throw new Error('msg is required.')
                }
                if (!signature) {
                    throw new Error('signature is required.')
                }
                const lightningService = getLightningService();
                const verifyRet = await lightningService.verifyMessage({
                    msg: Buffer.from(msg),
                    signature: signature
                })
                return combineResult({
                    result_type: 'verify_message',
                    result: {
                        valid: verifyRet.valid,
                        pubkey: verifyRet.pubkey
                    }
                })
            } catch (e) {
                return combineResult({ result_type: 'verify_message', error: { "code": "INTERNAL", "message": e.message } })
            }

        },
    }
}
module.exports = nwcMethodMap