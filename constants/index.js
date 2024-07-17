const ASSET_TYPE = {
    NORMAL: 0,
    COLLECTIBLE: 1,
}
const CLIENT_TYPE = {
    LN: 1,
    WALLET_UNLOCKER: 2,
    STATE: 3,
    WALLET_KIT: 4,
    SINGER: 5,
    CHANIN_KIT: 6,
    TAPRPC: 7,
    UNIVERSE: 8
}
const WALLET_STATE = {
    0: {
        code: 0,
        label: 'NON_EXISTING'
    },
    1: {
        code: 1,
        label: 'LOCKED'
    },
    2: {
        code: 2,
        label: 'UNLOCKED'
    },
    3: {
        code: 3,
        label: 'RPC_ACTIVE'
    },
    4: {
        code: 4,
        label: 'SERVER_ACTIVE'
    },
    255: {
        code: 255,
        label: 'WAITING_TO_START'
    }
}
const WALLET_STATE_CODE = {
    NON_EXISTING: 0,
    LOCKED: 1,
    UNLOCKED: 2,
    RPC_ACTIVE: 3,
    SERVER_ACTIVE: 4,
    WAITING_TO_START: 255
}
const EVENT_HANDLE_STATUS = {
    NO_HANDLE: 0,
    REPLAYING: 1,
    SUCCESS: 2,
    ERROR: 255
}
const REISTE_ROBOT_ADDR = "npub1me48869w43j30cfry9ayz9dsdl4gj54xppgk9krrv7g6hsq7psuqp3yusn"

const NWC_SUPPORT = ['get_info', 'get_balance', 'make_invoice', 'pay_invoice', 'lookup_invoice', 'list_transactions', 'sign_message', 'verify_message']

const FUNDING_CHANNEL_STATUS = {
    DELETE: -1,
    PENDING_PAYMENT: 0,
    PAYMENT_COMPLETE: 1,
    OPEN_CHANNEL_COMPLETE: 2,
    OPEN_CHANNEL_ERR: 254,
    DISABLED: 255
}

module.exports = {
    ASSET_TYPE,
    CLIENT_TYPE,
    WALLET_STATE,
    EVENT_HANDLE_STATUS,
    REISTE_ROBOT_ADDR,
    NWC_SUPPORT,
    FUNDING_CHANNEL_STATUS,
    WALLET_STATE_CODE
}