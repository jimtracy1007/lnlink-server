const { addInvoice, listAssets, queryRateTick } = require('./tprService.js')
const { combineResult, withChecks } = require("../common/index.js");
const { SATS_ID } = require('../../constants/index')
const { getNodeOwnerBalanceByAssetId } = require('./nwcService.js')

const getBuyFlashAccountAssetId = async () => {
    const NETWORK = process.env.NETWORK
    const assetName = NETWORK === 'mainnet' ? 'USDT' : 'USDL'
    const asset = await listAssets({}).find(item => item.asset_name === assetName)
    const asset_id = asset?.id
    return asset_id;
}
const get_buy_flash_account_info = async function () {
    try {
        const asset_id = await getBuyFlashAccountAssetId()
        const rateRet =
            asset_id === SATS_ID
                ? 1
                : await queryRateTick({
                    transaction_type: 0,
                    subject_asset_id: asset_id,
                    subject_asset_mount: 1,
                }).catch((e) => {
                    console.log("❌~ queryRateTick: ~ e", e.message);
                });
        const feeRate = rateRet?.success?.rate_tick?.rate
        const availableAssetLeft = await getNodeOwnerBalanceByAssetId(asset_id);
        return combineResult({
            result_type: "get_buy_flash_account_info",
            result: {
                fee_rate: feeRate,
                asset,
                available_asset_left: availableAssetLeft,
            },
        });
    } catch (e) {
        return combineResult({
            result_type: "get_buy_flash_account_info",
            error: { code: "INTERNAL", message: e.message },
        });
    }
}
const buy_flash_account = async function (args) {
    try {
        const { asset_amount, asset_id, expiry = 60 * 3, eventId } = args
        const invoice = await addInvoice({
            asset_amount,
            asset_id,
            expiry,
            event_id: eventId
        })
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
}
// TODO create flash_account_orders and read flash_account_orders tx和order关系表
const get_mine_flash_account = async function (args) {
    try {
        const { invoice } = args;
    } catch (e) {

    }
}
module.exports = {
    getBuyFlashAccountAssetId
}