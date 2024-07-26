
const { getLightningService, getWalletState } = require('../common/index');
const { WALLET_STATE_CODE, INVOICE_STATUS } = require('../../constants/index');
const { sleep, isInit } = require('../../utils');
const { updateTransactionByFilter, getMinOpendInvoiveIndex } = require('../db/lndSqliteService');
const dayjs = require('dayjs');
const Logger = require('../../log4js.js')
const logger = new Logger('default')
const { executeWithRetry } = require('../../utils/executeWithRetry')

const checkInvoice = async () => {
    try {
        const state = await getWalletState();
        if (state !== WALLET_STATE_CODE.SERVER_ACTIVE) {
            console.log(`loopCheckInvoice state ${state} is not SERVER_ACTIVE`);
            return
        }
        const { isMacaroonDecrypted } = isInit();
        if (!isMacaroonDecrypted) {
            console.log('loopCheckInvoice macaroon not reay');
            return;
        }
        const lightningService = getLightningService();
        const openedMinInvoiceIndex = await getMinOpendInvoiveIndex();
        logger.info(` ~ checkInvoice ~ openedMinInvoiceIndex:, ${openedMinInvoiceIndex ? openedMinInvoiceIndex : 'No Data'}`)
        if (!openedMinInvoiceIndex) {
            console.log('No Data');
        } else {
            const listPendingInvoices = await lightningService.listInvoices({ index_offset: openedMinInvoiceIndex - 1, reversed: false });

            console.log(`🚀 ~ checkInvoice ~ listPendingInvoices:",${listPendingInvoices?.invoices?.length}`)

            if (listPendingInvoices?.invoices) {
                for (let i = 0; i < listPendingInvoices?.invoices.length; i++) {
                    const invoice = listPendingInvoices?.invoices[i];

                    const stateUpper = invoice?.state?.toUpperCase();

                    const updateParams = {
                        add_index: invoice.add_index,
                        creation_data: Number(invoice.creation_date),
                        expiration_date: Number(invoice.creation_date) + Number(invoice.expiry),
                        state: INVOICE_STATUS[stateUpper],
                        description_hash: invoice.description_hash?.toString('hex'),
                        preimage: invoice.r_preimage?.toString('hex')
                    }
                    await updateTransactionByFilter(updateParams).catch(e => {
                        console.log('updateTransactionByFilter error:', e.message);
                    })
                }
            }
        }



    } catch (e) {
        console.log('listenerTransactions error:', e.message);
    }

}
const loopCheckInvoice = () => {
    executeWithRetry(checkInvoice, [], 'checkInvoice', 1, 10 * 1000, logger)
}
module.exports = loopCheckInvoice;