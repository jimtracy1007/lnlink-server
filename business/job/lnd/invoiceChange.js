const {
  INVOICE_STATUS,
  ACCOUNT_TYPE,
  NWC_PERMISSIONS,
} = require("@constants/index")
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

// Maximum retry attempts for operations
const MAX_RETRIES = 3
const OPERATION_TIMEOUT = 30 * 1000 // 30 seconds timeout for operations

/**
 * Process invoice and create flash account for user
 * @param {object} invoice - The invoice object
 * @param {number} retryCount - Current retry count
 * @returns {Promise<boolean>} Success status
 */
async function createFlashAccountForUser(invoice, retryCount = 0) {
  try {
    const transactionUser = await getTransactionUser({
      invoice: invoice.payment_request,
    })
    if (!transactionUser) {
      logger.info(`Job listenerInvoice add_index: ${invoice.add_index}`)
      return false
    }
    if (transactionUser.account_type !== ACCOUNT_TYPE.FLASH_REGISTER) {
      return false
    }

    if (
      transactionUser.status !== INVOICE_STATUS.SETTLED
    ) {
      logger.warn(`Job listenerInvoice createFlashAccountForUser transactionInvoice: ${invoice.payment_request} is not paid yet.`)
      return false
    }

    const amount = transactionUser.amount
    const { id: asset_id } = await getBuyFlashAccountAsset()
    const memo = JSON.parse(invoice.memo || "{}")

    const { pubkey, flash_account_url } = await generateLnlink({
      asset_id,
      permissions: NWC_PERMISSIONS,
      account_type: memo.account_type,
      social_id: memo.social_id,
      name: memo.name,
      decimal_auth_limit: amount,
      expire_time: dayjs().add(1, "month").unix(),
      parent_pubkey: null,
    })

    if (!pubkey) {
      throw new Error("Failed to generate pubkey")
    }

    const insertUserInfo = await getLnlinkUser({
      pubkey,
      include_expired: true,
    })

    const insertRet = await insertLnLinkOrder({
      transaction_id: transactionUser.id,
      user_id: insertUserInfo.id,
    })

    if (!insertRet) {
      throw new Error("Failed to insert LnLink order")
    }

    // Create tweet text
    const tweetText = `I've created a Flash account for you using LN Node and authorized a budget. Come and experience it!~@${
      memo.social_id || memo.name
    } ${flash_account_url}`

    logger.info(
      `Job listenerInvoice createFlashAccountForUser success: ${tweetText}`,
    )

    return true
  }
  catch (e) {
    logger.error(
      `Job listenerInvoice createFlashAccountForUser error: ${e.message}`,
    )

    if (retryCount < MAX_RETRIES) {
      const backoffTime = 2 ** retryCount * 1000
      logger.info(
        `Retrying createFlashAccountForUser in ${backoffTime}ms (attempt ${
          retryCount + 1
        }/${MAX_RETRIES})`,
      )
      await sleep(backoffTime)
      return createFlashAccountForUser(invoice, retryCount + 1)
    }

    return false
  }
}

/**
 * Add timeout to a promise
 * @param {Promise} promise - The promise to add timeout to
 * @param {number} ms - Timeout in milliseconds
 * @param {string} errorMessage - Error message on timeout
 * @returns {Promise} Promise with timeout
 */
function promiseWithTimeout(promise, ms, errorMessage) {
  const timeout = new Promise((_, reject) => {
    const id = setTimeout(() => {
      clearTimeout(id)
      reject(new Error(errorMessage))
    }, ms)
  })
  return Promise.race([promise, timeout])
}

async function invoiceChange(invoice) {
  try {
    logger.debug(`Received invoice event: ${invoice.add_index}, state: ${invoice.state}`)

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

    // Use Promise.all to wait for both operations to complete
    await Promise.all([
      promiseWithTimeout(
        updateTransactionByFilter(updateParams),
        OPERATION_TIMEOUT,
        "Update transaction operation timed out",
      ).catch((e) => {
        logger.error(
          `Job listenerInvoice updateTransactionByFilter error: ${e.message}`,
        )
      }),
      invoice.state === "SETTLED"
        ? promiseWithTimeout(
            createFlashAccountForUser(invoice),
            OPERATION_TIMEOUT * 2, // Longer timeout for account creation
            "Create flash account operation timed out",
          )
        : Promise.resolve(false),
    ])
  }
  catch (err) {
    logger.error(`Error processing invoice data: ${err.message}`)
  }
}

module.exports = invoiceChange
