const { addInvoice, listAssets, queryRateTick } = require("./tprService.js");
const {
  combineResult,
  withChecks,
  getLightningService,
  getAssetAmt,
} = require("../common/index.js");
const { SATS_ID, INVOICE_STATUS } = require("../../constants/index");
const { getNodeOwnerBalanceByAssetId } = require("./nwcService.js");
const {
  getLnlinkUserByInvoiceAndOrder,
  getTransactionByInvoice,
} = require("../db/lndSqliteService.js");
const dayjs = require("dayjs");
const {
  getLnlinkUser,
  insertTransaction,
} = require("../db/lndSqliteService.js");

const { satsToTaprootAssetByRate } = require("../../utils/index.js");

const getBuyFlashAccountAsset = async () => {
  const NETWORK = process.env.NETWORK;
  //const assetName = NETWORK === "mainnet" ? "USDT" : "USDL";
  const assetRet = await listAssets({});
  // console.log("🚀 ~ getBuyFlashAccountAsset ~ assetRet:", assetRet);
  let asset = {};
  if (NETWORK === "mainnet") {
    asset = await assetRet.find((item) => item.asset_name === "USDT");
  } else {
    asset = await assetRet.find(
      (item) =>
        item.id ===
        "5bd129d549bd68cad64f2c2db141732a523e4546a49662c390e8c14294aa7e84"
    );
  }
  return asset;
};
const get_buy_flash_account_info = async function () {
  try {
    const asset = await getBuyFlashAccountAsset();

    const { id: asset_id } = asset;

    const rateRet =
      asset_id === SATS_ID
        ? 1
        : await queryRateTick({
            transaction_type: 1,
            subject_asset_id: asset_id,
            subject_asset_mount: 1,
          }).catch((e) => {
            console.log("❌~ queryRateTick: ~ e", e.message);
          });

    const feeRate = rateRet?.ok?.asset_rates?.subjectAssetRate;

    const availableAssetLeft = await getNodeOwnerBalanceByAssetId(asset_id);
    return combineResult({
      result_type: "get_buy_flash_account_info",
      result: {
        id: asset.id,
        decimal: asset.decimal,
        asset_name: asset.asset_name,
        fee_rate: feeRate,
        available: availableAssetLeft.ownerBalance,
      },
    });
  } catch (e) {
    return combineResult({
      result_type: "get_buy_flash_account_info",
      error: { code: "INTERNAL", message: e.message },
    });
  }
};
const buy_flash_account = async function (args) {
  try {
    const {
      asset_amount,
      asset_id,
      social_id,
      expiry = 60 * 5,
      event_id,
      lnlinkUser,
      pay_asset_type,
    } = args;
    const lightningService = getLightningService();

    if (pay_asset_type === "sats") {
      const invoice = await lightningService.addInvoice({
        memo: social_id,
        value: asset_amount,
      });
      const amount = await getAssetAmt(asset_id, asset_amount);

      if (invoice) {
        const now = dayjs().unix();
        const linkUserId = lnlinkUser.id;
        const transaction = {
          event_id: event_id,
          amount: amount,
          type: "incoming",
          invoice: invoice?.payment_request,
          payment_hash: null,
          create_at: null,
          expire_at: null,
          status: INVOICE_STATUS.OPEN,
          link_user_id: linkUserId,
          description: null,
          description_hash: null,
          preimage: null,
          fees_paid: null,
          settled_at: null,
          add_index: invoice?.add_index,
        };
        await insertTransaction(transaction);
        return combineResult({
          result_type: "buy_flash_account",
          result: { invoice: invoice?.payment_request },
        });
      }
    } else if (pay_asset_type === "asset") {
      const invoice = await addInvoice({
        asset_id,
        asset_amount,
        lnlinkUser,
        event_id,
        description: social_id,
      });
      if (invoice) {
        return combineResult({
          result_type: "buy_flash_account",
          result: { invoice: invoice?.invoice_result?.payment_request },
        });
      }
    }
  } catch (e) {
    console.error(e.message);
    return combineResult({
      result_type: "buy_flash_account",
      error: { code: "INTERNAL", message: e.message },
    });
  }
};
const get_mine_flash_account = async function (args) {
  try {
    const { invoice } = args;
    const lnlink_user = await getLnlinkUserByInvoiceAndOrder({ invoice });
    if (!lnlink_user) {
      throw new Error(
        "Payment information not received yet. If you haven't paid, please make the payment first. If you have already paid, please retry after a moment."
      );
    }
    const p = lnlink_user?.node_pubkey;
    const sk = lnlink_user?.sk;
    const relay = process.env.OFFICAL_RELAY_URI;
    const connect_str = `nostr+walletconnect://${p}?relay=${relay}&secret=${sk}`;
    const social_id = lnlink_user?.social_id;
    const ret = {
      connect_str: connect_str,
      flash_account_url: `${process.env.FLASH_SITE_BASE_URI}?lnlink=${connect_str}`,
      social_id,
    };
    return combineResult({
      result_type: "get_mine_flash_account",
      result: ret,
    });
  } catch (e) {
    return combineResult({
      result_type: "get_mine_flash_account",
      error: { code: "INTERNAL", message: e.message },
    });
  }
};

const get_mine_transaction = async function (args) {
  try {
    const { invoice } = args;
    const ret = await getTransactionByInvoice({ invoice });
    return combineResult({
      result_type: "get_flash_account_transaction",
      result: ret,
    });
  } catch (e) {
    return combineResult({
      result_type: "get_flash_account_transaction",
      error: { code: "INTERNAL", message: e.message },
    });
  }
};
module.exports = {
  getBuyFlashAccountAsset,
  get_buy_flash_account_info,
  buy_flash_account,
  get_mine_flash_account,
  get_mine_transaction,
};
