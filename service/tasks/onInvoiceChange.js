
const { getLightningService, getWalletState } = require('../common/index');
const { WALLET_STATE_CODE, INVOICE_STATUS } = require('../../constants/index');
const { sleep } = require('../../utils');
const { updateTransactionByFilter } = require('../db/lndSqliteService');

const listenerInvoice = async () => {
    try {
        const state = await getWalletState();
        if (state !== WALLET_STATE_CODE.SERVER_ACTIVE) {
            await sleep(5000);
            return await listenerInvoice();
        }
        const lightningService = getLightningService();
        const invoiceStream = lightningService.subscribeInvoices({});
        console.log('✅ listenerInvoice start');
        invoiceStream.on('data', async (invoice) => {
            console.log('listener new invoice--->:', invoice.add_index);
            const updateParams = {
                add_index: invoice.add_index,
                create_at: Number(invoice.creation_date),
                expire_at: Number(invoice.creation_date) + Number(invoice.expiry),
                status: INVOICE_STATUS[invoice.state],
                description_hash: invoice.description_hash?.toString('hex'),
                preimage: invoice.r_preimage?.toString('hex'),
                type: 'incoming'
            }
            if (invoice.state === 'SETTLED') {
                updateParams.settled_at = Number(invoice.settle_date)
            }

            await updateTransactionByFilter(updateParams).catch(e => {
                console.log('updateTransactionByFilter error:', e.message);
            })
        });
        invoiceStream.on('status', async (status) => {
            console.log('status--->:', status);
        });
        invoiceStream.on('end', async () => {
            console.log('listenerInvoice end');
            await listenerInvoice();
        });
        invoiceStream.on('error', async (error) => {
            console.log('listenerInvoice error:', error.message);
            await listenerInvoice();
        });
    } catch (e) {
        console.log('listenerInvoice error:', e.message);
    }

}
module.exports = listenerInvoice;