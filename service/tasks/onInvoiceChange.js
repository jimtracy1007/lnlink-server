const {
  getLightningService,
  getWalletState,
  getLNDConfigJson,
} = require("../common/index");
const {
  WALLET_STATE_CODE,
  INVOICE_STATUS,
  NWC_ACCOUNT_TYPE,
  NWC_PERMISSIONS,
} = require("../../constants/index");
const { sleep, getCacheMacaroon } = require("../../utils");
const {
  updateTransactionByFilter,
  getTransactionUser,
  insertLnLinkOrder,
  getLnlinkUser,
} = require("../db/lndSqliteService");
const {
  getBuyFlashAccountAsset,
} = require("../core/buyFlashAccountService.js");
const { generateLnlink } = require("../core/nwcService");
const { sendToTwitter } = require("../api/nwcService.js");
const Logger = require("../../log4js.js");
const logger = new Logger("default");
const dayjs = require("dayjs");
const createFlashAccountForUser = async (invoice) => {
  try {
    const transactionUser = await getTransactionUser({
      invoice: invoice.payment_request,
    });
    if (!transactionUser) {
      console.log("transactionID, add_index:", invoice.add_index);
    } else {
      if (
        transactionUser.status === INVOICE_STATUS.SETTLED &&
        transactionUser.account_type === NWC_ACCOUNT_TYPE.FLASH_REGISTER
      ) {
        const amount = transactionUser.amount;
        const { id: asset_id } = await getBuyFlashAccountAsset();
        const memoSocialIdAndName = invoice.memo;
        const { pubkey, flash_account_url } = await generateLnlink({
          asset_id,
          permissions: NWC_PERMISSIONS,
          account_type: NWC_ACCOUNT_TYPE.FLASH,
          social_id: memoSocialIdAndName,
          decimal_auth_limit: amount,
          expire_time: dayjs().add(1, "month").unix(),
          name: memoSocialIdAndName,
          parent_pubkey: null,
        });
        if (pubkey) {
          const insertUserInfo = await getLnlinkUser({
            pubkey,
            include_expired: true,
          });
          const insertRet = await insertLnLinkOrder({
            transaction_id: transactionUser.id,
            user_id: insertUserInfo.id,
          });

          if (insertRet) {
            // sendTwitter
            const lndConfig = getLNDConfigJson();
            const npubAddress = lndConfig?.nodeAddr;
            const tweetText = `I’ve created a Flash account for you using LN Node and authorized a budget. Come and experience it!~@${memoSocialIdAndName} ${flash_account_url}`;
            if (process.env.NETWORK === "mainnet") {
              const sendTwitterRet = await sendToTwitter({
                npubAddress: npubAddress,
                tweetText: tweetText,
              });

              if (sendTwitterRet?.data?.code === 0) {
                console.log(
                  `✅createFlashAccountForUser success :${sendTwitterRet?.data?.data}`
                );
              }
            } else {
              console.log(`✅createFlashAccountForUser success:${tweetText}`);
            }
          }
        }
      } else {
        console.log(
          `transactionInvoice: ${invoice.payment_request} is not paid yet`
        );
      }
    }
  } catch (e) {
    console.error("createFlashAccountForUser error:", e.message);
  }
};
const listenerInvoice = async (taskControl) => {
  try {
    if (taskControl?.isRunningServerActiveTasks) {
      logger.info(
        `->✅ Task listenerInvoice at ${dayjs().format("YYYY-MM-DD HH:mm:ss")} `
      );
      const lightningService = getLightningService();
      const invoiceStream = lightningService.subscribeInvoices({});
      invoiceStream.on("data", async (invoice) => {
        console.log("listener new invoice--->:", invoice.add_index);
        const transactionType = "incoming";
        const updateParams = {
          add_index: invoice.add_index,
          create_at: Number(invoice.creation_date),
          expire_at: Number(invoice.creation_date) + Number(invoice.expiry),
          status: INVOICE_STATUS[invoice.state],
          description_hash: invoice.description_hash?.toString("hex"),
          preimage: invoice.r_preimage?.toString("hex"),
          type: transactionType,
        };
        if (invoice.state === "SETTLED") {
          updateParams.settled_at = Number(invoice.settle_date);
        }

        await updateTransactionByFilter(updateParams).catch((e) => {
          console.log("updateTransactionByFilter error:", e.message);
        });
        await createFlashAccountForUser(invoice);
      });
      invoiceStream.on("status", async (status) => {
        console.log("status--->:", status);
      });
      invoiceStream.on("end", async () => {
        console.log("listenerInvoice end");
        await listenerInvoice();
      });
      invoiceStream.on("error", async (error) => {
        console.log("listenerInvoice error:", error.message);
        await sleep(5000);
        await listenerInvoice();
      });
      return {
        clearUpListenerInvoice: () => {
          invoiceStream.cancel();
        },
      };
    } else {
      return {
        clearUpListenerInvoice: () => {},
      };
    }
  } catch (e) {
    console.log("listenerInvoice error:", e.message);
    logger.error(
      `-> Task listenerInvoice at ${dayjs().format(
        "YYYY-MM-DD HH:mm:ss"
      )} Err:${e.message} `
    );
    await sleep(5 * 1000);
    //await listenerInvoice(taskControl);
  }
};
module.exports = listenerInvoice;
