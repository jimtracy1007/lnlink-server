const { addInvoice, listAssets, queryRateTick } = require("./tprService.js");
const { combineResult, withChecks } = require("../common/index.js");
const { SATS_ID } = require("../../constants/index");
const { getNodeOwnerBalanceByAssetId } = require("./nwcService.js");
const {
  getLnlinkUserByInvoiceAndOrder,
  getTransactionByInvoice,
} = require("../db/lndSqliteService.js");
// TODO 如何判断asset是哪个币种,暂时写死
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
        "9aeea2328b246cdee17f04a5bbef11836034553eebf02297b071271fd64bd158"
    );
  }
  return asset;
};
const get_buy_flash_account_info = async function () {
  try {
    const asset = await getBuyFlashAccountAsset();
    console.log("🚀 ~ asset---->:", asset)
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
    const feeRate = rateRet?.success?.rate_tick?.rate;
    //console.log("🚀 ~ feeRate:", feeRate);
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
    } = args;
    const invoice = await addInvoice({
      asset_amount,
      asset_id,
      expiry,
      event_id: event_id,
      description: social_id,
      lnlinkUser,
    });
    if (invoice) {
      return combineResult({
        result_type: "buy_flash_account",
        result: { invoice: invoice?.invoice_result?.payment_request },
      });
    }
  } catch (e) {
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
