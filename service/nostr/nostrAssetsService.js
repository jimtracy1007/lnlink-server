
const getlndInstance = require('../lnd/instance')
const send = async (args) => {
    const { invoice } = args
    const lndInstance = getlndInstance();
    const lightningService = lndInstance.getLightningService();
    const ret = await lightningService.sendPaymentSync({ payment_request: invoice })
    return ret
}
const receive = async (args) => {
    const { memo, value } = args
    const lndInstance = getlndInstance();
    const lightningService = lndInstance.getLightningService();
    const ret = await lightningService.addInvoice({ memo, value })
    return ret
}
module.exports = {
    send,
    receive
}