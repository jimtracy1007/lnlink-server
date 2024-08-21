const { getLNDConfigJson } = require("../common/index.js");
const {
  NWC_ACCOUNT_TYPE,
  EXPIRE_TIME_MAP,
  AUTH_LIMIT_MAP,
  NWC_PERMISSIONS,
  SATS_ID,
} = require("../../constants/index.js");
const {
  getLnlinkUser,
  insertLnlinkUser,
  getLnLinkUserListByPage,
  updateLnlinkUser,
  statLnLinkUserData,
} = require("../db/lndSqliteService.js");
const { stringToFixedBytes } = require("../../utils/lnlink.js");

const { getAssetDecimal } = require("./tprService.js");
const {
  nip19,
  generateSecretKey,
  getPublicKey,
  generatePrivateKey,
} = require("nostr-tools");
const Logger = require("../../log4js.js");
const dayjs = require("dayjs");
const { default: Decimal } = require("decimal.js");
const logger = new Logger("default");

const getLnlinkInfo = async (args) => {
  const permissions = NWC_PERMISSIONS;
  const auth_limit = Object.keys(AUTH_LIMIT_MAP);
  const expire_time = Object.keys(EXPIRE_TIME_MAP);
  const { total_auth_budget, budget_spent } = await statLnLinkUserData();
  let link_info = {};
  const { pubkey } = args;
  if (pubkey) {
    link_info = await getLnlinkUser({ pubkey, include_expired: true });
  }
  return {
    permissions,
    auth_limit,
    expire_time,
    link_info,
    total_auth_budget,
    budget_spent,
  };
};
const generateLnlink = async (args) => {
  const {
    permissions = [],
    account_type,
    social_id,
    auth_limit,
    expire_time,
    name,
    asset_id,
  } = args;
  if (account_type == NWC_ACCOUNT_TYPE.FLASH && !social_id) {
    throw new Error("SocialId is required for flash account");
  }
  const lndConfig = getLNDConfigJson();
  const { nodeAddr } = lndConfig;
  const p = nip19.decode(nodeAddr).data;
  const relay = process.env.OFFICAL_RELAY_URI;
  const skSalt = `${social_id}${name}${nodeAddr}${dayjs().unix()}`;
  const skBuffer = stringToFixedBytes(skSalt, 32);
  const sk =
    account_type == NWC_ACCOUNT_TYPE.NORMAL
      ? generatePrivateKey()
      : Buffer.from(skBuffer).toString("hex");
  const pubkey = getPublicKey(sk);

  // get asset dicimal
  const decimal = asset_id === SATS_ID ? 0 : await getAssetDecimal(asset_id);
  const format_auth_limit = new Decimal(auth_limit)
    .mul(Math.pow(10, decimal))
    .toString();

  //console.log("format_auth_limit", format_auth_limit);
  const generateParams = {
    name,
    pubkey,
    sk: sk,
    relay,
    node_pubkey: p,
    account_type: Number(account_type),
    asset_id: !asset_id ? SATS_ID : asset_id,
    social_id,
    auth_limit: format_auth_limit,
    permissions: JSON.stringify(permissions),
    expire_time: EXPIRE_TIME_MAP[expire_time],
  };

  const retInsert = await insertLnlinkUser(generateParams).catch((e) => {
    logger.info(e.message);
    throw new Error(`Get nwc error ${e.message}`);
  });

  if (retInsert !== 1) {
    throw new Error("Get nwc error");
  } else {
    logger.info("insert new nwc success.");
    return {
      connectStr: `nostr+walletconnect://${p}?relay=${relay}&secret=${sk}`,
    };
  }
};
const getLnlinkUserList = async (args) => {
  const { page = 1, pageSize = 20, type, only_runing = false } = args;
  const ret = await getLnLinkUserListByPage({
    page: page,
    pageSize,
    type,
    onlyRuning: only_runing,
  });
  const { total_auth_budget, budget_spent } = await statLnLinkUserData();
  return { ...ret, total_auth_budget, budget_spent };
};
const updateLnlinkUserStatus = async (args) => {
  const {
    id,
    status,
    page = 1,
    pageSize = 20,
    type,
    only_runing = false,
  } = args;
  const updateRet = await updateLnlinkUser({ id, status });
  let ret = { success: updateRet == 1 };
  const list = await getLnLinkUserListByPage({
    page: page,
    pageSize,
    type,
    onlyRuning: only_runing,
  });
  return {
    ...ret,
    list,
  };
};
module.exports = {
  generateLnlink,
  getLnlinkInfo,
  getLnlinkUserList,
  updateLnlinkUserStatus,
};
