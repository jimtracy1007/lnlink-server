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
  getAvailableUserSumAuthLimit,
  getTotalAuthLimitByParent,
} = require("../db/lndSqliteService.js");
const { stringToFixedBytes } = require("../../utils/lnlink.js");
const { getOpenedChannelList } = require("./lndService.js");
const { getAssetDecimal } = require("./tprService.js");
const { nip19, getPublicKey, generatePrivateKey } = require("nostr-tools");
const Logger = require("../../log4js.js");
const dayjs = require("dayjs");
const Decimal = require("decimal.js");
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

const getNodeOwnerBalanceByAssetId = async (assetId) => {
  const sumAuthLimit = await getAvailableUserSumAuthLimit(assetId);
  console.log(
    "🚀 ~ getNodeOwnerBalanceByAssetId ~ sumAuthLimit:",
    sumAuthLimit
  );
  const listChannels = await getOpenedChannelList();
  if (assetId === SATS_ID) {
    const satsChannels = listChannels.filter(
      (item) =>
        item.active === true && item.commitment_type?.indexOf("TAPROOT") === -1
    );
    const satsBalance = satsChannels.reduce((total, item) => {
      const totalBalance = new Decimal(total)
        .plus(item.local_balance)
        .minus(item.local_chan_reserve_sat)
        .toNumber();
      return totalBalance;
    }, 0);

    return {
      ownerBalance: new Decimal(satsBalance).minus(sumAuthLimit).toNumber(),
    };
  }

  if (assetId !== SATS_ID) {
    const tprChannels = listChannels.map((item) => {
      if (item.active) {
        if (
          item?.custom_channel_data?.assets?.[0]?.asset_utxo?.asset_genesis
            ?.asset_id === assetId
        ) {
          const customChannel = item?.custom_channel_data?.assets?.[0];
          return {
            ...customChannel,
          };
        }
      }
      return {
        local_balance: 0,
      };
    });
    const assetBalance = tprChannels.reduce((total, item) => {
      total = new Decimal(total).plus(item.local_balance).toNumber();
      return total;
    }, 0);

    console.log("assetBalance", assetBalance);
    return {
      ownerBalance: new Decimal(assetBalance).minus(sumAuthLimit).toNumber(),
    };
  }
};

const isEnoughBalance = async (assetId, formatAuthLimit, parent_pubkey) => {
  if (!parent_pubkey) {
    let channelsBalance = 0;
    const listChannels = await getOpenedChannelList();
    let usedAmount = await getAvailableUserSumAuthLimit(assetId);
    if (assetId === SATS_ID) {
      const satsChannels = listChannels.filter(
        (item) =>
          item.active === true &&
          item.commitment_type?.indexOf("TAPROOT") === -1
      );
      channelsBalance = satsChannels.reduce((total, item) => {
        const totalBalance = new Decimal(total)
          .plus(item.local_balance)
          .minus(item.local_chan_reserve_sat)
          .toNumber();
        return totalBalance;
      }, 0);
    }
    if (assetId !== SATS_ID) {
      const tprChannels = listChannels.map((item) => {
        if (item.active) {
          if (
            item?.custom_channel_data?.assets?.[0]?.asset_utxo?.asset_genesis
              ?.asset_id === assetId
          ) {
            const customChannel = item?.custom_channel_data?.assets?.[0];
            return {
              ...customChannel,
            };
          }
        }
        return {
          local_balance: 0,
        };
      });

      channelsBalance = tprChannels.reduce((total, item) => {
        const sum_total = new Decimal(total)
          .plus(item.local_balance)
          .toNumber();
        return sum_total;
      }, 0);
    }
    const n = new Decimal(usedAmount).plus(formatAuthLimit).toNumber();
    console.log(
      "🚀 ~ isEnoughBalance ~channelsBalance n---:",
      channelsBalance,
      n,
      new Decimal(channelsBalance).gte(n)
    );
    //channelsBalance = channelsBalance * 0.95
    //left 5% use to fee
    return new Decimal(channelsBalance).gte(n);
  } else {
    const parent = await getLnlinkUser({
      pubkey: parent_pubkey,
      asset_id: assetId,
    });
    const parentAuthLimit = parent?.auth_limit || 0;
    const usedAmount =
      (await getTotalAuthLimitByParent({ parent_pubkey, asset_id: assetId })
        ?.total) || 0;

    const n = new Decimal(usedAmount).plus(formatAuthLimit).toNumber();
    console.log(
      "🚀 ~ isEnoughBalance ~parent n---:",
      parent_pubkey,
      parentAuthLimit,
      n,
      new Decimal(parentAuthLimit).gt(n)
    );
    return new Decimal(parentAuthLimit).gt(n);
  }
};

const generateLnlink = async (args) => {
  const {
    permissions = [],
    account_type,
    social_id,
    auth_limit,
    decimal_auth_limit,
    expire_time,
    name,
    asset_id,
    parent_pubkey,
  } = args;
  if (account_type == NWC_ACCOUNT_TYPE.FLASH && !social_id) {
    throw new Error("SocialId is required for flash account");
  }
  const lndConfig = getLNDConfigJson();

  const { nodeAddr } = lndConfig;

  const decimal = asset_id === SATS_ID ? 0 : await getAssetDecimal(asset_id);

  const format_auth_limit = decimal_auth_limit
    ? decimal_auth_limit
    : new Decimal(auth_limit).mul(Math.pow(10, decimal)).toString();

  const isEnough = await isEnoughBalance(
    asset_id,
    format_auth_limit,
    parent_pubkey
  );
  if (!isEnough) {
    throw new Error("Available balance is not enough");
  }
  const p = nip19.decode(nodeAddr).data;
  const relay = process.env.OFFICAL_RELAY_URI;
  const skSalt = `${social_id}${name}${nodeAddr}${dayjs().unix()}`;
  const skBuffer = stringToFixedBytes(skSalt, 32);
  const sk =
    account_type == NWC_ACCOUNT_TYPE.NORMAL
      ? generatePrivateKey()
      : Buffer.from(skBuffer).toString("hex");
  const pubkey = getPublicKey(sk);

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
    expire_time: expire_time,
    parent_pubkey,
  };

  const retInsert = await insertLnlinkUser(generateParams).catch((e) => {
    logger.info(e.message);
    throw new Error(`Get nwc error ${e.message}`);
  });

  if (retInsert !== 1) {
    throw new Error("Get nwc error");
  } else {
    logger.info("insert new nwc success.");
    const connect_str = `nostr+walletconnect://${p}?relay=${relay}&secret=${sk}`;
    return {
      pubkey,
      connect_str: connect_str,
      flash_account_url: `${process.env.FLASH_SITE_BASE_URI}?lnlink=${connect_str}`,
    };
  }
};
const getLnlinkUserList = async (args) => {
  const {
    page = 1,
    pageSize = 20,
    type,
    only_runing = false,
    parent_pubkey,
    search = "",
  } = args;
  const ret = await getLnLinkUserListByPage({
    page: page,
    pageSize,
    type,
    onlyRuning: only_runing,
    parent_pubkey,
    search,
  });
  //console.log('ret', ret)
  const mapUserList = ret?.list?.map((item) => {
    let temItem = { ...item };
    if (item.account_type == NWC_ACCOUNT_TYPE.FLASH) {
      temItem.connect_str = `nostr+walletconnect://${item.node_pubkey}?relay=${process.env.OFFICAL_RELAY_URI}&secret=${item.sk}`;
      temItem.flash_account_url = `${process.env.FLASH_SITE_BASE_URI}?lnlink=${temItem.connect_str}`;
    }
    return temItem;
  });
  ret.list = mapUserList;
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
    parent_pubkey,
    search = "",
  } = args;
  const updateRet = await updateLnlinkUser({ id, status });
  let ret = { success: updateRet == 1 };
  const retList = await getLnLinkUserListByPage({
    page: page,
    pageSize,
    type,
    onlyRuning: only_runing,
    parent_pubkey,
    search,
  });
  const mapUserList = retList?.list?.map((item) => {
    let temItem = { ...item };
    if (item.account_type == NWC_ACCOUNT_TYPE.FLASH) {
      temItem.connect_str = `nostr+walletconnect://${item.node_pubkey}?relay=${process.env.OFFICAL_RELAY_URI}&secret=${item.sk}`;
      temItem.flash_account_url = `${process.env.FLASH_SITE_BASE_URI}?lnlink=${temItem.connect_str}`;
    }
    return temItem;
  });
  retList.list = mapUserList;
  return {
    ...ret,
    ...retList,
  };
};
module.exports = {
  generateLnlink,
  getLnlinkInfo,
  getLnlinkUserList,
  updateLnlinkUserStatus,
  getNodeOwnerBalanceByAssetId,
};
