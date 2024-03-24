var express = require('express');
var router = express.Router();
const path = require('path')
const { to } = require('await-to-js');

var { sendResponse, convertHexObjToBase64Obj } = require('../utils/index')
var TaprootAssets = require('../service/taproot/index.js');

// const host = process.env.GRPC_HOST

const taprootAsset = new TaprootAssets({
  /* host: 'tapd.nostrassets.com:10029',
  macaroonFilePath: path.join(__dirname, '../taprootAssets/admin.macaroon') */
  host: host,
  macaroonFilePath: process.env.MACARNOON_PATH,
  certFilePath: process.env.CERT_FILE_PATH
})
const assetsService = taprootAsset.getAssetsService();

/* listAssets */
router.get('/assets/list', async function (req, res) {
  const { withWitness = true, includeSpent = true, includeLeased = true } = req.query
  const [err, retAssetList] = await to(assetsService.listAssets({ with_witness: withWitness, include_spent: includeSpent, include_leased: includeLeased }))
  if (err) {
    sendResponse(res, 500, err.message, null)
    return;
  }
  const { assets = [] } = retAssetList
  sendResponse(res, 0, '', assets)
});


//decodeAddr
router.post('/assets/decodeAddr', async function (req, res) {
  const { addr } = req.body
  if (!addr) {
    sendResponse(res, 500, '', null)
    return;
  }
  const [err, retDecodeAddr] = await to(assetsService.decodeAddr(addr))
  if (err) {
    sendResponse(res, 500, err.message, null)
    return;
  }
  sendResponse(res, 0, '', retDecodeAddr)
})

//queryAssetStats
/* router.get('/universe/queryAssetStats', async function (req, res) {
  const { assetNameFilter, assetIdFilter, assetTypeFilter = 1, sortBy = 1, direction = 0, offset = 0, limit = 0 } = req.query
  let queryData = {
    asset_name_filter: assetNameFilter,
    asset_id_filter: assetIdFilter,
    asset_type_filter: assetTypeFilter,
    sort_by: sortBy,
    offset: Number(offset),
    limit: Number(limit),
    direction
  }
  queryData = convertHexObjToBase64Obj(queryData)
  const [err, ret] = await to(universeService.queryAssetStats(queryData))
  if (err) {
    sendResponse(res, 500, err.message, null)
    return;
  }
  const { asset_stats } = ret
  sendResponse(res, 0, '', asset_stats);
})
 */
module.exports = router;
