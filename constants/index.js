const dayjs = require("dayjs");

const ASSET_TYPE = {
  NORMAL: 0,
  COLLECTIBLE: 1,
};
const CLIENT_TYPE = {
  LN: 1,
  WALLET_UNLOCKER: 2,
  STATE: 3,
  WALLET_KIT: 4,
  SINGER: 5,
  CHANIN_KIT: 6,
  TAPRPC: 7,
  UNIVERSE: 8,
  TAPCHANNEL: 9,
  PRICE_ORACLE: 10,
  LIT_STATUS: 11,
};
const WALLET_STATE = {
  0: {
    code: 0,
    label: "NON_EXISTING",
  },
  1: {
    code: 1,
    label: "LOCKED",
  },
  2: {
    code: 2,
    label: "UNLOCKED",
  },
  3: {
    code: 3,
    label: "RPC_ACTIVE",
  },
  4: {
    code: 4,
    label: "SERVER_ACTIVE",
  },
  255: {
    code: 255,
    label: "WAITING_TO_START",
  },
};
const WALLET_STATE_CODE = {
  NON_EXISTING: 0,
  LOCKED: 1,
  UNLOCKED: 2,
  RPC_ACTIVE: 3,
  SERVER_ACTIVE: 4,
  WAITING_TO_START: 255,
};
const EVENT_HANDLE_STATUS = {
  NO_HANDLE: 0,
  REPLAYING: 1,
  SUCCESS: 2,
  ERROR: 255,
};
const REISTE_ROBOT_ADDR =
  "npub1me48869w43j30cfry9ayz9dsdl4gj54xppgk9krrv7g6hsq7psuqp3yusn";

const NWC_PERMISSIONS = [
  "get_info",
  "get_balance",
  "make_invoice",
  "pay_invoice",
  "lookup_invoice",
  //   "get_taproot_balance",
  //   "make_taproot_invoice",
  //   "pay_taproot_invoice",
  "list_transactions",
  "create_flash_account",
  "list_flash_accounts",
  "toggle_enable_flash_account",
  // "sign_message",
  // "verify_message",
];

const FLASH_REGISTER_PERMISSIONS = [
  "get_buy_flash_account_info",
  "buy_flash_account",
  "get_mine_flash_account",
  "get_mine_transaction",
];

const FUNDING_CHANNEL_STATUS = {
  DELETE: -1,
  PENDING_PAYMENT: 0,
  PAYMENT_COMPLETE: 1,
  OPEN_CHANNEL_COMPLETE: 2,
  OPEN_CHANNEL_ERR: 254,
  DISABLED: 255,
};
const NWC_ACCOUNT_TYPE = {
  NORMAL: 1,
  FLASH: 2,
  FLASH_REGISTER: 3,
  OWNER: 4,
};
const EXPIRE_TIME_MAP = {
  "1w": dayjs().unix() + 7 * 24 * 60 * 60,
  "1m": dayjs().unix() + 30 * 24 * 60 * 60,
  never: Number.MAX_SAFE_INTEGER,
};
const AUTH_LIMIT_MAP = {
  "10k": 10000,
  "25k": 25000,
  "50k": 50000,
  "100k": 100000,
  "1m": 1000000,
  // 'unlimited': Number.MAX_SAFE_INTEGER
};
const INVOICE_STATUS = {
  OPEN: 0,
  SETTLED: 1,
  CANCELED: 2,
  ACCEPTED: 3,
  EXPIRED: 4,
  FAIED: 5,
  ERROR: 99,
};

const PAYMENT_STATUS = {
  IN_FLIGHT: 1,
  SUCCEEDED: 2,
  FAILED: 3,
  INITIATED: 4,
};

const SATS_ID = "0x000000000000000000000000000000000000000";

const WHITE_PUBKEY_LIST = {
  mainnet: [],
  regtest: [],
};

module.exports = {
  ASSET_TYPE,
  CLIENT_TYPE,
  WALLET_STATE,
  EVENT_HANDLE_STATUS,
  REISTE_ROBOT_ADDR,
  NWC_PERMISSIONS,
  NWC_ACCOUNT_TYPE,
  FUNDING_CHANNEL_STATUS,
  WALLET_STATE_CODE,
  EXPIRE_TIME_MAP,
  AUTH_LIMIT_MAP,
  INVOICE_STATUS,
  PAYMENT_STATUS,
  SATS_ID,
  WHITE_PUBKEY_LIST,
  FLASH_REGISTER_PERMISSIONS,
};
