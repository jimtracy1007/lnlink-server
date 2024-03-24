const ASSET_TYPE = {
    NORMAL: 0,
    COLLECTIBLE: 1
}
const CLIENT_TYPE = {
    LN: 1,
    WALLET_UNLOCKER: 2,
    STATE: 3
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
module.exports = {
    ASSET_TYPE,
    CLIENT_TYPE,
    WALLET_STATE
}