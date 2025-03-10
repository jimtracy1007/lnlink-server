const {
  INVOICE_STATUS,
  ACCOUNT_TYPE,
  NWC_PERMISSIONS,
  WALLET_STATE_CODE,
} = require("@constants/index")
const {
  getLightningService,
  getWalletState,
} = require("../../common/index")
const {
  getBuyFlashAccountAsset,
} = require("../../service/buyFlashAccountService")
const {
  updateTransactionByFilter,
  getTransactionUser,
  insertLnLinkOrder,
  getLnlinkUser,
} = require("../../service/dbService")
const { generateLnlink } = require("../../service/nwcService")
const { sleep } = require("../../utils")
const Logger = require("../../utils/log4js.js")

const logger = new Logger("job")
const dayjs = require("dayjs")

async function createFlashAccountForUser(invoice) {
  try {
    const transactionUser = await getTransactionUser({
      invoice: invoice.payment_request,
    })
    if (!transactionUser) {
      logger.info(`Job listenerInvoice add_index: ${invoice.add_index}`)
    }
    else {
      if (
        transactionUser.status === INVOICE_STATUS.SETTLED
        && transactionUser.account_type === ACCOUNT_TYPE.FLASH_REGISTER
      ) {
        const amount = transactionUser.amount
        const { id: asset_id } = await getBuyFlashAccountAsset()
        const memoSocialIdAndName = invoice.memo
        const { pubkey, flash_account_url } = await generateLnlink({
          asset_id,
          permissions: NWC_PERMISSIONS,
          account_type: ACCOUNT_TYPE.FLASH,
          social_id: memoSocialIdAndName,
          decimal_auth_limit: amount,
          expire_time: dayjs().add(1, "month").unix(),
          name: memoSocialIdAndName,
          parent_pubkey: null,
        })
        if (pubkey) {
          const insertUserInfo = await getLnlinkUser({
            pubkey,
            include_expired: true,
          })
          const insertRet = await insertLnLinkOrder({
            transaction_id: transactionUser.id,
            user_id: insertUserInfo.id,
          })

          if (insertRet) {
            // sendTwitter
            // const lndConfig = getLNDConfigJson()
            // const npubAddress = lndConfig?.nodeAddr
            const tweetText = `I’ve created a Flash account for you using LN Node and authorized a budget. Come and experience it!~@${memoSocialIdAndName} ${flash_account_url}`
            if (process.env.NETWORK === "mainnet") {
              /* const sendTwitterRet = await sendToTwitter({
                  npubAddress,
                  tweetText,
                })

                if (sendTwitterRet?.data?.code === 0) {
                  console.log(
                    `✅createFlashAccountForUser success :${sendTwitterRet?.data?.data}`,
                  )
                } */

              logger.info(`Job listenerInvoice createFlashAccountForUser success:${tweetText}`)
            }
            else {
              logger.info(`Job listenerInvoice createFlashAccountForUser success:${tweetText}`)
            }
          }
        }
      }
      else {
        logger.warn(`Job listenerInvoice createFlashAccountForUser transactionInvoice: ${invoice.payment_request} is not paid yet`)
      }
    }
  }
  catch (e) {
    logger.error(`Job listenerInvoice createFlashAccountForUser error:${e.message}`)
  }
}
let isInvoiceListener = false
const CHECK_INTERVAL = 5 * 1000
async function listenerInvoice() {
  try {
    logger.info(
      `Job listenerInvoice at ${dayjs().format("YYYY-MM-DD HH:mm:ss")} `,
    )
    if (!isInvoiceListener) {
      // check state
      const state = await getWalletState(false)
      if (state !== WALLET_STATE_CODE.SERVER_ACTIVE) {
        logger.warn(`Job listenerInvoice:${state},only active state can start listenerInvoice`)
        await sleep(CHECK_INTERVAL)
        return
      }

      const lightningService = getLightningService()
      const invoiceStream = lightningService.subscribeInvoices({})
      isInvoiceListener = true
      invoiceStream.on("data", async (invoice) => {
        const transactionType = "incoming"
        const updateParams = {
          add_index: invoice.add_index,
          create_at: Number(invoice.creation_date),
          expire_at: Number(invoice.creation_date) + Number(invoice.expiry),
          status: INVOICE_STATUS[invoice.state],
          description_hash: invoice.description_hash?.toString("hex"),
          preimage: invoice.r_preimage?.toString("hex"),
          type: transactionType,
        }
        if (invoice.state === "SETTLED") {
          updateParams.settled_at = Number(invoice.settle_date)
        }

        await updateTransactionByFilter(updateParams).catch((e) => {
          logger.error(`Job listenerInvoice updateTransactionByFilter error: ${e.message}`)
        })
        await createFlashAccountForUser(invoice)
      })
      invoiceStream.on("end", async () => {
        await listenerInvoice()
      })
      invoiceStream.on("error", async (error) => {
        logger.error(`Job listenerInvoice error:${error.message}`)
        await sleep(CHECK_INTERVAL)
        invoiceStream?.cancel()
        isInvoiceListener = false
        await listenerInvoice()
      })
    }
    else {
      logger.warn("Job listenerInvoice skip reason: listenerInvoice already running.")
    }
  }
  catch (e) {
    logger.warn(`Job listenerInvoice:${e.message},will retry after 5s`)
    await sleep(CHECK_INTERVAL)
    isInvoiceListener = false
    listenerInvoice()
  }
}
module.exports = listenerInvoice
