const {
  getTprService,
  getTapchannelService,
  getLightningService,
  checkWalletState,
  checkTprEnabled,
  decryptNostrString,
  getUniverseService,
  getPriceOracleService,
  isConnectPeer,
  getPayFeeLimit,
  getLNDConfigJson,
  withChecks,
} = require("../common/index.js");
const dayjs = require("dayjs");
const {
  storeEnctryptTaprMacaroon,
  sleep,
  isHex,
} = require("../../utils/index.js");
const {
  WALLET_STATE_CODE,
  SATS_ID,
  INVOICE_STATUS,
} = require("../../constants/index.js");
const Decimal = require("decimal.js");
const wrapperCache = require("../../utils/nodeCache.js");
const {
  getLnlinkUser,
  insertTransaction,
} = require("../db/lndSqliteService.js");
const { nip19 } = require("nostr-tools");

const syncUniverse = withChecks(async (args) => {
  const { universe_host=process.env.UNISERVE_SERVER_HOST, sync_mode = 1, sync_targets } = args;
  const universeService = getUniverseService();
  const retSyncUniverse = await universeService.syncUniverse({
    universe_host,
    sync_mode: Number(sync_mode),
    sync_targets,
  });
  return retSyncUniverse;
});

const bakeTaprootMacaroon = async (args) => {
  const checkStateRet = await checkWalletState(WALLET_STATE_CODE.SERVER_ACTIVE);
  const { secret, origin_secret } = args;
  let enabled = true;
  if (!secret && !origin_secret) {
    throw new Error("secret is required.");
  }
  const password = origin_secret
    ? origin_secret
    : await decryptNostrString(secret);

  //console.log("password", password);
  if (checkStateRet) {
    const lightningService = getLightningService();
    const permissions = [
      { entity: "uri", action: "/taprpc.TaprootAssets/GetInfo" },
      { entity: "uri", action: "/taprpc.TaprootAssets/ListBalances" },
      { entity: "uri", action: "/taprpc.TaprootAssets/NewAddr" },
      { entity: "uri", action: "/taprpc.TaprootAssets/DecodeAddr" },
      { entity: "uri", action: "/taprpc.TaprootAssets/SendAsset" },
      { entity: "uri", action: "/taprpc.TaprootAssets/ListAssets" },
      { entity: "uri", action: "/taprpc.TaprootAssets/FetchAssetMeta" },
      { entity: "uri", action: "/taprpc.TaprootAssets/QueryAddrs" },
      { entity: "uri", action: "/taprpc.TaprootAssets/AddrReceives" },
      { entity: "uri", action: "/taprpc.TaprootAssets/ListUtxos" },
      { entity: "uri", action: "/universerpc.Universe/SyncUniverse" },
      { entity: "uri", action: "/universerpc.Universe/QueryAssetStats" },
      { entity: "uri", action: "/universerpc.Universe/Info" },
      { entity: "uri", action: "/universerpc.Universe/MultiverseRoot" },
      { entity: "uri", action: "/universerpc.Universe/AssetRoots" },
      { entity: "uri", action: "/universerpc.Universe/QueryAssetRoots" },
      { entity: "uri", action: "/universerpc.Universe/DeleteAssetRoot" },
      { entity: "uri", action: "/universerpc.Universe/AssetLeafKeys" },
      { entity: "uri", action: "/universerpc.Universe/AssetLeaves" },
      { entity: "uri", action: "/universerpc.Universe/QueryProof" },
      { entity: "uri", action: "/universerpc.Universe/InsertProof" },
      { entity: "uri", action: "/universerpc.Universe/PushProof" },
      { entity: "uri", action: "/universerpc.Universe/ListFederationServers" },
      { entity: "uri", action: "/universerpc.Universe/AddFederationServer" },
      { entity: "uri", action: "/universerpc.Universe/DeleteFederationServer" },
      { entity: "uri", action: "/universerpc.Universe/UniverseStats" },
      { entity: "uri", action: "/universerpc.Universe/QueryAssetStats" },
      { entity: "uri", action: "/universerpc.Universe/QueryEvents" },
      {
        entity: "uri",
        action: "/tapchannelrpc.TaprootAssetChannels/FundChannel",
      },
      {
        entity: "uri",
        action: "/tapchannelrpc.TaprootAssetChannels/EncodeCustomRecords",
      },
      {
        entity: "uri",
        action: "/tapchannelrpc.TaprootAssetChannels/SendPayment",
      },
      {
        entity: "uri",
        action: "/tapchannelrpc.TaprootAssetChannels/AddInvoice",
      },
      {
        entity: "uri",
        action: "/priceoraclerpc.PriceOracle/QueryRateTick",
      },
    ];
    const bakeMacaroonRequest = {
      permissions,
      root_key_id: "18441921392371827000",
      allow_external_permissions: true,
    };
    const bakeMacarnoonRet = await lightningService
      .bakeMacaroon(bakeMacaroonRequest)
      .catch((e) => {
        console.log("bakeMacaroonRet e", e.message);
        enabled = false;
      });
    if (bakeMacarnoonRet?.macaroon) {
      const bufferBakeMacaroon = Buffer.from(bakeMacarnoonRet?.macaroon, "hex");
      console.log(
        "🚀 ~ bakeTaprootMacaroon ~ bufferBakeMacaroon:",
        bufferBakeMacaroon?.length
      );
      storeEnctryptTaprMacaroon(bufferBakeMacaroon, "" + password);
      if (bufferBakeMacaroon.length) {
        enabled = true;
      }
      return {
        enabled: enabled,
      };
    } else {
      enabled = false;
    }
  } else {
    enabled = false;
  }
  return {
    enabled: enabled,
  };
};
const getAssetDecimal = withChecks(async (assetId) => {

  const cacheAssetMate = wrapperCache.get("assetDecimal") || {};
  if (cacheAssetMate[assetId]) {
    return cacheAssetMate[assetId];
  }
  if (assetId === SATS_ID) {
    return 0;
  }
  const tprService = getTprService();
  const ret = await tprService.fetchAssetMeta({
    asset_id: Buffer.from(assetId, "hex"),
  });

  const metaData = ret.data;
  const decodeMetaData = Buffer.from(metaData, "hex").toString();

  let assetItem = {};
  if (decodeMetaData) {
    try {
      if (isHex(decodeMetaData)) {
        assetItem = JSON.parse(Buffer.from(decodeMetaData, "hex").toString());
      } else {
        assetItem = JSON.parse(decodeMetaData);
      }
    } catch (e) {
      console.log(e, decodeMetaData)
    }
  }

  const decimal = assetItem?.decimal || assetItem?.decimal_display || 0;
  cacheAssetMate[assetId] = decimal;
  wrapperCache.set("assetDecimal", cacheAssetMate);
  console.log('assetInfo------>', { ...assetItem, assetId })
  return decimal;
});

const newTprAddr = withChecks(async (args) => {
  const tprService = getTprService();
  const { asset_id, amt } = args;
  const decimal = await getAssetDecimal(asset_id);
  const decimalAmount = new Decimal(amt).mul(10 ** decimal).toNumber();
  const retNewAddr = await tprService.newAddr({
    asset_id: Buffer.from(asset_id, "hex"),
    amt: decimalAmount,
  });
  return retNewAddr;
});

const listTprBalances = withChecks(async (args) => {
  const tprService = getTprService();
  const { asset_id } = args;

  const request =
    typeof asset_id === "boolean"
      ? {
        asset_id: asset_id,
        //asset_filter: Buffer.from(asset_id, "hex"),
      }
      : {
        asset_id: Boolean(asset_id),
        asset_filter: Buffer.from(asset_id, "hex"),
      };
  const retListBalances = await tprService.listBalances(request);
  return retListBalances?.asset_balances;
});

const sendTprAsset = withChecks(async (args) => {
  const tprService = getTprService();
  //console.log("🚀 ~ sendTprAsset ~ args:", args);
  const { tap_addrs, fee_rate } = args;
  const retSendAsset = await tprService.sendAsset({
    tap_addrs: tap_addrs,
    fee_rate,
  });
  return retSendAsset;
});

const getTprInfo = withChecks(async () => {
  const tprService = getTprService();
  const retGetInfo = await tprService.getInfo();
  return retGetInfo;
});

const getUniverseInfo = withChecks(async () => {
  const universeService = getUniverseService();
  const retGetInfo = await universeService.info();
  return retGetInfo;
});

const fundChannel = withChecks(async (args) => {
  const tapChannelService = getTapchannelService();
  const lightningService = getLightningService();

  const { asset_amount, asset_id, fee_rate_sat_per_vbyte,push_sat } = args;

  const NODE_PUBKEY = process.env.NOSTR_NODE_NPUBKEY;
  if (!NODE_PUBKEY) {
    throw new Error("NODE_PUBKEY is not set");
  }
  const decimal = await getAssetDecimal(asset_id);
  const decimalAmount = new Decimal(asset_amount).mul(10 ** decimal).toNumber();
  const retIsConnectPeer = await isConnectPeer({ node_pubkey: NODE_PUBKEY });
  if (!retIsConnectPeer) {
    throw new Error("Peer not connected");
  }
  const peerPubkey = Buffer.from(NODE_PUBKEY, "hex");
  const fundChannelArgs = {
    asset_amount: decimalAmount,
    asset_id: Buffer.from(asset_id, "hex"),
    fee_rate_sat_per_vbyte,
    peer_pubkey: peerPubkey,
  }
  if (push_sat) {
    fundChannelArgs.push_sat = push_sat
  }
  const retFundChannel = await tapChannelService.fundChannel(fundChannelArgs);
  return retFundChannel;
});

const addInvoice = withChecks(async (args) => {
  const tapChannelService = getTapchannelService();
  const lightningService = getLightningService();
  const {
    asset_amount,
    asset_id,
    description = "",
    description_hash = "",
    expiry = 60 * 5, //5min
    lnlinkUser,
    event_id,
  } = args;
  const NODE_PUBKEY = process.env.NOSTR_NODE_NPUBKEY;
  const configInfo = getLNDConfigJson();
  const ownerPubkey = nip19.decode(configInfo.owner).data;
  const owner = await getLnlinkUser({
    pubkey: ownerPubkey,
  });
  const linkUserId = lnlinkUser.id;
  if (!NODE_PUBKEY) {
    throw new Error("NODE_PUBKEY is not set");
  }
  const retIsConnectPeer = await isConnectPeer({ node_pubkey: NODE_PUBKEY });
  if (!retIsConnectPeer) {
    throw new Error("Peer not connected");
  }
  const decimal = await getAssetDecimal(asset_id);
  const decimalAmount = new Decimal(asset_amount).mul(10 ** decimal).toNumber();
  const peerPubkey = Buffer.from(NODE_PUBKEY, "hex");
  const addInvoiceParams = {
    asset_amount: decimalAmount,
    asset_id: Buffer.from(asset_id, "hex"),
    peer_pubkey: peerPubkey,
    invoice_request: {
      memo: description,
      expiry: expiry,
      description_hash: description_hash
        ? Buffer.from(description_hash, "hex")
        : undefined,
    },
  };
  console.log("addInvoiceParams------->", {
    asset_amount: decimalAmount,
    asset_id: asset_id,
    peer_pubkey: NODE_PUBKEY,
    invoice_request: {
      memo: description,
      expiry: expiry,
      description_hash: description_hash
        ? Buffer.from(description_hash, "hex")
        : undefined,
    },
  });

  const invoice = await tapChannelService.addInvoice({
    asset_amount: decimalAmount,
    asset_id: Buffer.from(asset_id, "hex"),
    //peer_pubkey: peerPubkey,
    invoice_request: {
      memo: description,
      expiry: expiry,
      description_hash: description_hash
        ? Buffer.from(description_hash, "hex")
        : undefined,
    },
  });
  console.log("invoice--->", invoice);
  const now = dayjs().unix();
  const transaction = {
    event_id: event_id,
    amount: decimalAmount,
    type: "incoming",
    invoice: invoice?.invoice_result?.payment_request,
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
    add_index: invoice?.invoice_result?.add_index,
  };
  await insertTransaction(transaction);

  return invoice;
});

const sendPayment = withChecks(async (args) => {
  const tapChannelService = getTapchannelService();
  const lightningService = getLightningService();
  const { asset_amount, asset_id, payment_request, outgoing_chan_id } = args;
  const decimal = await getAssetDecimal(asset_id);
  const decimalAmount = asset_amount
    ? new Decimal(asset_amount).mul(10 ** decimal).toNumber()
    : 0;
  const NODE_PUBKEY = process.env.NOSTR_NODE_NPUBKEY;
  if (!NODE_PUBKEY) {
    throw new Error("NODE_PUBKEY is not set");
  }
  const retIsConnectPeer = await isConnectPeer({ node_pubkey: NODE_PUBKEY });
  if (!retIsConnectPeer) {
    throw new Error("Peer not connected");
  }
  const peerPubkey = Buffer.from(NODE_PUBKEY, "hex");
  const fee_limit_sat = await getPayFeeLimit({ invoice: payment_request });
  const paymentRequest = {
    payment_request: payment_request,
    timeout_seconds: 60 * 2,
    fee_limit_sat: fee_limit_sat,
    allow_self_payment: true,
  };

  if (outgoing_chan_id) {
    //paymentRequest.outgoing_chan_ids = [Number(outgoing_chan_id)]
    paymentRequest.outgoing_chan_id = Number(outgoing_chan_id);
  }

  const sendParams = {
    asset_amount: decimalAmount,
    asset_id: Buffer.from(asset_id, "hex"),
    peer_pubkey: peerPubkey,
    payment_request: paymentRequest,
  };
  console.log("paymentRequest------->>", sendParams);
  const retSendPayment = await tapChannelService.sendPayment(sendParams);
  return retSendPayment;
});

const queryRateTick = withChecks(async (args) => {
  const priceOracleService = getPriceOracleService();
  const {
    transaction_type, // 0 buy 1 sell
    subject_asset_id,
    subject_asset_mount,
    payment_asset_id = "0000000000000000000000000000000000000000000000000000000000000000",
  } = args;
  const request = {
    transaction_type: transaction_type,
    subject_asset: {
      asset_id: Buffer.from(subject_asset_id, "hex"),
    },
    subject_asset_max_amount: subject_asset_mount,
    payment_asset: {
      asset_id: Buffer.from(payment_asset_id, "hex"),
    },
  };
  const retQueryRateTick = await priceOracleService.queryRateTick(request);
  return retQueryRateTick;
});

const listAssets = withChecks(
  async (args = { page_index: 0, page_size: 20 }) => {
    const { page_index, page_size } = args;
    const limit = page_size;
    const offset = page_index * page_size;
    const universeService = getUniverseService();
    const tprService = getTprService();
    const NETWORK = process.env.NETWORK;
    const balances = await listTprBalances({ asset_id: true });

    if (NETWORK === "mainnet") {
      const retUSDT = await universeService
        .queryAssetRoots({
          id: {
            asset_id: Buffer.from(
              "0f929c417705fd4ad6fda742e107809367c7f5f10135cc6c5302bde3cb5982f1",
              "hex"
            ),
          },
        })
        .catch((e) => {
          console.log("queryAssetRoots USDT Error---->", e);
        });
      const retBORGUR = await universeService
        .queryAssetRoots({
          id: {
            asset_id: Buffer.from(
              "a9b7c7367b9ad647651ff710a6b2ff9fa5c0d186b6eb2ff541eb4a98f6bbdd4b",
              "hex"
            ),
          },
        })
        .catch((e) => {
          console.log("queryAssetRoots USDL Error---->", e);
        });

      const assetsList = [retUSDT, retBORGUR].map(async (item, index) => {
        const universeRoot = item.issuance_root;
        const assetId = universeRoot.id?.asset_id;
        const decimal = await getAssetDecimal(assetId);
        console.log("🚀 ~ assetsList ~ decimal:", decimal)
        return {
          id: universeRoot.id?.asset_id,
          asset_name: universeRoot?.asset_name,
          // amount: value?.mssmt_root?.root_sum,
          decimal: decimal,
          balance: balances?.[assetId]?.balance || 0,
        };
      });
      const retAssetsList = (await Promise.all(assetsList)) || [];
      const cacheAssetMate = wrapperCache.get("assetDecimal") || {};
      retAssetsList.forEach((asset) => {
        cacheAssetMate[asset.id] = asset.decimal;
      });
      wrapperCache.set("assetDecimal", cacheAssetMate);
      return retAssetsList;
    } else {
      const retListAsset = await universeService.assetRoots({
        offset: offset,
        limit: limit,
        with_amounts_by_id: true,
      });
      const universeRoots = retListAsset.universe_roots || [];
    
      const assetsList = Object.entries(universeRoots).map(
        async ([key, value], index) => {
          const assetId = value.id?.asset_id;

          const decimal = await getAssetDecimal(assetId);
          return {
            id: assetId,
            asset_name: value?.asset_name,
            // amount: value?.mssmt_root?.root_sum,
            decimal: decimal,
            balance: balances?.[assetId]?.balance || 0,
          };
        }
      );

      const assetsRet = await Promise.allSettled(assetsList)

      const retAssetsList = assetsRet.filter(item => item.status === 'fulfilled').map(item => item.value)
      console.log("🚀 ~ -------------------------getAssetsList:", retAssetsList);
      const cacheAssetMate = wrapperCache.get("assetDecimal") || {};
      retAssetsList.forEach((asset) => {
        cacheAssetMate[asset.id] = asset.decimal;
      });
      wrapperCache.set("assetDecimal", cacheAssetMate);
      return retAssetsList;
    }
  }
);
    


module.exports = {
  bakeTaprootMacaroon,
  newTprAddr,
  listTprBalances,
  listAssets,
  sendTprAsset,
  getTprInfo,
  syncUniverse,
  getUniverseInfo,
  fundChannel,
  addInvoice,
  sendPayment,
  queryRateTick,
  getAssetDecimal,
};
