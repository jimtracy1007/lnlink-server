const dayjs = require("dayjs")
const { WALLET_STATE_CODE, INVOICE_STATUS } = require("../../constants/index")
const Logger = require("../../log4js.js")
const { sleep, getCacheMacaroon } = require("../../utils")
const { getLightningService, getWalletState } = require("../common/index")
const {
  updateTransactionByFilter,
  getMinOpendInvoiveIndex,
} = require("../db/lndSqliteService")

const logger = new Logger("default")
const { executeWithRetry } = require("../../utils/executeWithRetry")

const TASK_INTERVAL = 10 * 1000
async function checkInvoice() {
  try {
    const lightningService = getLightningService()
    const openedMinInvoiceIndex = await getMinOpendInvoiveIndex()
    logger.info(
      ` ~ checkInvoice ~ openedMinInvoiceIndex:, ${openedMinInvoiceIndex || "No Data"
      }`,
    )
    if (openedMinInvoiceIndex) {
      const listPendingInvoices = await lightningService.listInvoices({
        index_offset: openedMinInvoiceIndex - 1,
        reversed: false,
      })

      if (listPendingInvoices?.invoices) {
        for (let i = 0; i < listPendingInvoices?.invoices.length; i++) {
          const invoice = listPendingInvoices?.invoices[i]
          const stateUpper = invoice?.state?.toUpperCase()
          /* console.log(
            Number(invoice.creation_date) + Number(invoice.expiry) >
              dayjs().unix()
          ); */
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
            console.log("updateTransactionByFilter error:", e.message)
          })
        }
      }
    }
  }
  catch (e) {
    console.log("listenerTransactions error:", e.message)
  }
}
async function loopCheckInvoice(taskControl) {
  try {
    while (taskControl.isRunningServerActiveTasks) {
      logger.info(
        `->✅  Task loopCheckInvoice at ${dayjs().format("YYYY-MM-DD HH:mm:ss")} `,
      )
      if (!taskControl.isRunningServerActiveTasks)
        break
      await checkInvoice()
      await sleep(TASK_INTERVAL)
    }
  }
  catch (e) {
    logger.error(
      `-> -> Task loopCheckInvoice at ${dayjs().format("YYYY-MM-DD HH:mm:ss")},${e.message
      } `,
    )
    await sleep(5000)
    loopCheckInvoice(taskControl)
  }
  // executeWithRetry(checkInvoice, [], "checkInvoice", 1, 5 * 1000, logger);
}
module.exports = loopCheckInvoice
