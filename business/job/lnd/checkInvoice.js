const { INVOICE_STATUS } = require("@constants/index")
const { getLightningService, isLndInitialized } = require("../../common/index")
const {
  updateTransactionByFilter,
  getMinOpendInvoiveIndex,
} = require("../../service/dbService.js")
const Logger = require("../../utils/log4js.js")

const logger = new Logger("job")

async function checkInvoice() {
  try {
    const isInitialized = await isLndInitialized()
    if (!isInitialized) {
      logger.info("Job checkInvoice skip reason: LND not initialized yet.")
      return
    }
    const lightningService = getLightningService()
    const openedMinInvoiceIndex = await getMinOpendInvoiveIndex()

    if (openedMinInvoiceIndex) {
      const listPendingInvoices = await lightningService.listInvoices({
        index_offset: openedMinInvoiceIndex - 1,
        reversed: false,
      })

      if (listPendingInvoices?.invoices) {
        for (let i = 0; i < listPendingInvoices?.invoices.length; i++) {
          const invoice = listPendingInvoices?.invoices[i]
          const stateUpper = invoice?.state?.toUpperCase()
          const updateParams = {
            add_index: invoice.add_index,
            create_at: Number(invoice.creation_date),
            expire_at: Number(invoice.creation_date) + Number(invoice.expiry),
            status: INVOICE_STATUS[stateUpper],
            description_hash: invoice.description_hash?.toString("hex"),
            preimage: invoice.r_preimage?.toString("hex"),
            type: "incoming",
          }

          if (invoice.state === "SETTLED") {
            updateParams.settled_at = Number(invoice.settle_date)
          }

          await updateTransactionByFilter(updateParams).catch((e) => {
            logger.error(`Job checkInvoice updateTransactionByFilter error: ${e.message}`)
          })
        }
      }
    }
  }
  catch (e) {
    logger.error(`Job checkInvoice error : ${e.message}`)
  }
}

module.exports = checkInvoice
