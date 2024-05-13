const getlndInstance = require('../lnd/instance');

const { NWC_SUPPORT } = require('../../constants/index.js')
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
            const lightningService = getlndInstance().getLightningService();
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
                    methods: NWC_SUPPORT
                }
                return combineResult({ result_type: 'get_info', result })
            }

            return combineResult({ result_type: 'get_info', error: { "code": "INTERNAL", "message": "getInfo error" } })
        },
        list_transactions: async (params = {}) => {
            return {
                result_type: 'list_transactions',
                result: {
                    transactions: []
                }
            }
        },
        get_balance: async (params = {}) => {
            //msats
            try {
                const lightningService = getlndInstance().getLightningService();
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
            const lightningService = getlndInstance().getLightningService();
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
            if (!invoice) {
                return combineResult({ result_type: 'pay_invoice', error: { "code": "BAD_REQUEST", "message": "invoice is required" } })
            }
            const lightningService = getlndInstance().getLightningService();
            const payment = await lightningService.sendPaymentSync({
                payment_request: invoice
            }).catch(e => {
                return combineResult({ result_type: 'pay_invoice', error: { "code": "INTERNAL", "message": e.message } })
            })
            //console.log('payment', payment)
            if (payment?.payment_preimage) {
                return combineResult({ result_type: 'pay_invoice', result: { preimage: payment?.payment_preimage, payment_hash: payment?.payment_hash } })
            }
            return combineResult({ result_type: 'pay_invoice', error: { "code": "PAYMENT_FAILED", "message": payment.payment_error } })
        }
    }
}
module.exports = nwcMethodMap