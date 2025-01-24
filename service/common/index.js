const {
  getConfigFilePath,
  decyptWrapperSK,
  isHex,
  encryptWrapperSK,
  getCacheMacaroon,
  satsToTaprootAssetByRate,
} = require("../../utils/index");
const getWalletInstance = require("../walletUnlocker/instance.js");
const LndInstance = require("../lnd/instance.js");
const TaprootAssetsInstance = require("../taprootAssets/instance.js");
const wrapperCache = require("../../utils/nodeCache");
const fs = require("fs");
const { WALLET_STATE_CODE } = require("../../constants/index.js");
const { nip04, getPublicKey } = require("nostr-tools");
const getLNDConfigJson = () => {
  const { lndConfigFilePath } = getConfigFilePath();
  if (!fs.existsSync(lndConfigFilePath)) {
    throw new Error("Wrapper is not initialized yet");
  }
  if (wrapperCache.get("lndConfig")) {
    return wrapperCache.get("lndConfig");
  }
  console.log("!!!Read lndconfig from file");
  let retObj = JSON.parse(fs.readFileSync(lndConfigFilePath, "utf-8"));
  if (retObj) {
    if (retObj.wrappersk) {
      retObj.wrappersk = decyptWrapperSK(retObj.wrappersk);
    }
    wrapperCache.set("lndConfig", retObj);
  }
  return retObj;
};

const writeLNDConfig = (lndConfig) => {
  let cloneLndConfig = { ...lndConfig };
  const { lndConfigFilePath } = getConfigFilePath();
  const { wrappersk } = cloneLndConfig;
  if (wrappersk) {
    if (isHex(wrappersk)) {
      wrapperCache.set("lndConfig", cloneLndConfig);
      cloneLndConfig.wrappersk = encryptWrapperSK(wrappersk);
    } else {
      cloneLndConfig.wrappersk = wrappersk;
      wrapperCache.set("lndConfig", {
        ...cloneLndConfig,
        wrappersk: decyptWrapperSK(wrappersk),
      });
    }
  }
  fs.writeFileSync(lndConfigFilePath, JSON.stringify(cloneLndConfig, null, 2));
};
const getWalletService = () => {
  const walletInstance = getWalletInstance();
  const walletUnlockerService = walletInstance.getWalletUnlockerService();
  const walletStateService = walletInstance.getStateService();
  return { walletUnlockerService, walletStateService };
};
const getWalletState = async (isFromCache = true) => {
  if (!isFromCache) {
    const { walletStateService } = getWalletService();
    const walletState = await walletStateService.getState();
    return walletState?.state || 0;
  }
  return wrapperCache.get("walletState");
};
const getLightningService = () => {
  return LndInstance.getLightningService();
};

const getTprService = () => {
  return TaprootAssetsInstance.getTaprootAssetService();
};
const getUniverseService = () => {
  return TaprootAssetsInstance.getUniverseService();
};
const getTapchannelService = () => {
  return TaprootAssetsInstance.getTapchannelService();
};
const getPriceOracleService = () => {
  return TaprootAssetsInstance.getPriceOracleService();
};
const checkWalletState = async (
  expectState = WALLET_STATE_CODE.SERVER_ACTIVE
) => {
  const state = await getWalletState();
  if (state < expectState) {
    throw new Error(`LND is not server-active yet.Currnet state is:${state}`);
  }
  return true;
};
const checkTprEnabled = async () => {
  const { taprootMacaroonPath, originTaprootMacaroonPath } =
    getConfigFilePath();
  const state = await getWalletState();
  const { taprootMacaroon } = getCacheMacaroon();
  if (
    !taprootMacaroon ||
    !fs.existsSync(originTaprootMacaroonPath) ||
    state != WALLET_STATE_CODE.SERVER_ACTIVE
  ) {
    return false;
  }
  // check universe server
  /* const universeService = getUniverseService();
  const universeServerList = await universeService.listFederationServers();

  const isAddLnfiServer = universeServerList?.servers.find(
    (item) => item.host === process.env.UNISERVE_SERVER_HOST
  );
  if (!isAddLnfiServer) {
    throw new Error("Universe server is not enabled yet.");
  } */
  return true;
};

const decryptNostrString = async (enctryptStr) => {
  let lndConfig = getLNDConfigJson();
  const sk = lndConfig.wrappersk;
  const from = getPublicKey(getPublicKey(sk));
  const decodeStr = await nip04.decrypt(sk, from, enctryptStr);
  return "" + decodeStr;
};
const isConnectPeer = async ({ node_pubkey }) => {
  const NODE_PUBKEY = node_pubkey
    ? node_pubkey
    : process.env.NOSTR_NODE_NPUBKEY;
  const lightningService = getLightningService();
  const retListpeers = await lightningService.listPeers({});
  return (
    retListpeers?.peers?.findIndex((peer) => peer.pub_key === NODE_PUBKEY) > -1
  );
};
const getPayFeeLimit = async ({ invoice, fixedLimit = 100 }) => {
  const lightningService = getLightningService();
  const decodeInvoice = await lightningService.decodePayReq({
    pay_req: invoice,
  });
  const invoiceAmount = decodeInvoice.num_satoshis;
  const computedFee = parseInt(invoiceAmount * 0.01);
  if (computedFee < fixedLimit) {
    return fixedLimit;
  }
  return computedFee;
};
const combineResult = ({ result_type, result = {}, error }) => {
  const ret = {
    result_type,
  };
  if (error) {
    ret.error = error;
  } else {
    ret.result = result;
  }
  return ret;
};

const withChecks =
  (fn) =>
  async (...args) => {
    const checkTprEnabledRet = await checkTprEnabled();
    const checkStateRet = await checkWalletState(WALLET_STATE_CODE.RPC_ACTIVE);
    if (checkTprEnabledRet && checkStateRet) {
      return await fn(...args);
    } else {
      if (!checkTprEnabledRet) {
        throw new Error("TaprootAssets not enabled");
      }
      if (!checkStateRet) {
        throw new Error("Wallet state is not active");
      }
    }
  };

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

const getAssetAmt = async (assetId, satsAmt) => {
  try {
    const rateRet = await queryRateTick({
      transaction_type: 1,
      subject_asset_id: assetId,
      subject_asset_mount: 1,
    });
    const feeRate = rateRet?.ok?.asset_rates?.subjectAssetRate;
    const estimateAssetAmount = satsToTaprootAssetByRate(satsAmt, feeRate);
    return estimateAssetAmount;
  } catch (e) {
    console.error("getAssetAmt error:", e.message);
  }
};

module.exports = {
  writeLNDConfig,
  getLNDConfigJson,
  getWalletService,
  getWalletState,
  getLightningService,
  getTprService,
  checkWalletState,
  checkTprEnabled,
  decryptNostrString,
  getUniverseService,
  getTapchannelService,
  getPriceOracleService,
  isConnectPeer,
  getPayFeeLimit,
  combineResult,
  withChecks,
  getAssetAmt,
};
