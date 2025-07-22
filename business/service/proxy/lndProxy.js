const { WALLET_STATE_CODE } = require("@constants/index.js")
const { getLightningService, checkWalletState } = require("../../common/index.js")

const { sendMsgToAgent } = require("../aiService.js")

const {
  getLightSparkBalance,
  lightsparkAddFunds,
  lightsparkWithdraw,
  lightSparkSend,
  lightsparkReceive,
  generateTestSendInvoice,
} = require("../lightsparkService.js")

const {
  getTerminalStatus,
  configTerminal,
  stopTerminal,
  restartTerminal,
} = require("../litdService.js")

const {
  send,
  receive,
  getNSTNodeInfo,
  getNodeState,
  getNSTChannelList,
  nstOpenChannel,
  nstGenseed,
  nstInitWallet,
  nstSendCoins,
  nstCloseChannel,
  listPeers,
  nstConnectPeer,
  nstUnlock,
  nstBakeNode,
  nstSignMessage,
  nstVerifyMessage,
  nstGetTransactions,
  newAddress,
  startLink,
} = require("../lndService.js")

const {
  generateLnlink,
  getLnlinkInfo,
  getLnlinkUserList,
  updateLnlinkUserStatus,
} = require("../nwcService.js")

// taprootassets
const {
  newTprAddr,
  decodeAddr,
  listAssets,
  bakeTaprootMacaroon,
  sendTprAsset,
  syncUniverse,
  fundChannel,
  addInvoice: addTprInvoice,
  sendPayment: sendTprPayment,
  queryRateTick,
  decodeAssetPayReq,
} = require("../tapdService.js")

function withCheckWallet(method, expectState) {
  return async (...args) => {
    await checkWalletState(expectState)
    return await method(...args)
  }
}

function lndProxy() {
  return {
    // -----node
    getInfo: async () => {
      return {
        method: getNSTNodeInfo,
        argNames: [],
        readonly: true,
      }
    },
    getState: async () => {
      return {
        method: getNodeState,
        argNames: [],
        readonly: true,
      }
    },
    genseed: withCheckWallet(() => {
      return {
        method: nstGenseed,
        argNames: [],
        readonly: false,
      }
    }, WALLET_STATE_CODE.NON_EXISTING),
    initWallet: withCheckWallet(() => {
      return {
        method: nstInitWallet,
        argNames: ["password", "withinfo", "cipher_seed_mnemonic"],
        readonly: false,
      }
    }, WALLET_STATE_CODE.NON_EXISTING),
    unlock: async () => {
      return {
        method: nstUnlock,
        argNames: ["wallet_password"],
        readonly: false,
      }
    },
    sendCoins: withCheckWallet (() => {
      return {
        method: nstSendCoins,
        argNames: ["addr", "amount", "sat_per_vbyte", "send_all"],
        readonly: false,
      }
    }, WALLET_STATE_CODE.SERVER_ACTIVE),
    signMessage: withCheckWallet(() => {
      return {
        method: nstSignMessage,
        argNames: ["msg"],
        readonly: false,
      }
    }, [WALLET_STATE_CODE.RPC_ACTIVE, WALLET_STATE_CODE.SERVER_ACTIVE]),
    verifyMessage: withCheckWallet(() => {
      return {
        method: nstVerifyMessage,
        argNames: ["msg", "signature"],
        readonly: false,
      }
    }, [WALLET_STATE_CODE.RPC_ACTIVE, WALLET_STATE_CODE.SERVER_ACTIVE]),
    bakeNode: async () => {
      return {
        method: nstBakeNode,
        argNames: [],
        readonly: false,
      }
    },
    listPeers: withCheckWallet(() => {
      return {
        method: listPeers,
        argNames: [],
        readonly: true,
      }
    }, WALLET_STATE_CODE.SERVER_ACTIVE),
    walletBalance: withCheckWallet(() => {
      return {
        method: getLightningService().walletBalance,
        argNames: [],
        readonly: true,
      }
    }, [WALLET_STATE_CODE.RPC_ACTIVE, WALLET_STATE_CODE.SERVER_ACTIVE]),
    newAddress: withCheckWallet(() => {
      return {
        method: newAddress,
        argNames: ["type"],
        readonly: true,
      }
    }, WALLET_STATE_CODE.SERVER_ACTIVE),
    decodeAddr: withCheckWallet(() => {
      return {
        method: decodeAddr,
        argNames: ["addr"],
        readonly: false,
      }
    }, WALLET_STATE_CODE.SERVER_ACTIVE),

    stopLitd: async () => {
      return {
        method: stopTerminal,
        argNames: [],
        readonly: false,
      }
    },
    restartLitd: async () => {
      return {
        method: restartTerminal,
        argNames: [],
        readonly: false,
      }
    },
    // -------channel
    addInvoice: withCheckWallet(() => {
      return {
        method: getLightningService().addInvoice,
        argNames: ["invoice"],
        readonly: false,
      }
    }, WALLET_STATE_CODE.SERVER_ACTIVE),
    decodePayReq: withCheckWallet(() => {
      return {
        method: getLightningService().decodePayReq,
        argNames: ["pay_req"],
        readonly: true,
      }
    }, [WALLET_STATE_CODE.RPC_ACTIVE, WALLET_STATE_CODE.SERVER_ACTIVE]),
    sendPayment: withCheckWallet(() => {
      return {
        method: getLightningService().sendPaymentSync,
        argNames: ["payment_request"],
        readonly: false,
      }
    }, WALLET_STATE_CODE.SERVER_ACTIVE),
    listChannels: withCheckWallet(() => {
      return {
        method: getNSTChannelList,
        argNames: [],
        readonly: true,
      }
    }, [WALLET_STATE_CODE.RPC_ACTIVE, WALLET_STATE_CODE.SERVER_ACTIVE]),
    openChannel: withCheckWallet(() => {
      return {
        method: nstOpenChannel,
        argNames: [
          "host",
          "node_pubkey",
          "amount",
          "push_sat",
          "private",
          "close_address",
          "sat_per_vbyte",
          "fund_max",
        ],
        readonly: false,
      }
    }, WALLET_STATE_CODE.SERVER_ACTIVE),
    closeChannel: withCheckWallet(() => {
      return {
        method: nstCloseChannel,
        argNames: [
          "channel_point_str",
          "force",
          "no_wait",
          "delivery_address",
          "sat_per_vbyte",
        ],
        readonly: false,
      }
    }, WALLET_STATE_CODE.SERVER_ACTIVE),
    connectPeer: withCheckWallet(() => {
      return {
        method: nstConnectPeer,
        argNames: ["pubkey", "host", "perm", "timeout"],
        readonly: false,
      }
    }, WALLET_STATE_CODE.SERVER_ACTIVE),
    // send to nostrassets
    send: withCheckWallet(() => {
      return {
        method: send,
        argNames: ["invoice"],
        readonly: false,
      }
    }, WALLET_STATE_CODE.SERVER_ACTIVE),
    // receive from nostrassets
    receive: withCheckWallet(() => {
      return {
        method: receive,
        argNames: ["memo", "value"],
        readonly: false,
      }
    }, WALLET_STATE_CODE.SERVER_ACTIVE),

    // taprootassets
    enableTapd: withCheckWallet(() => {
      return {
        method: bakeTaprootMacaroon,
        argNames: ["secret", "origin_secret"],
        readonly: false,
      }
    }, WALLET_STATE_CODE.SERVER_ACTIVE),
    listAssets: withCheckWallet(() => {
      return {
        method: listAssets,
        argNames: ["page_index", "page_size"],
        readonly: true,
      }
    }, WALLET_STATE_CODE.SERVER_ACTIVE),

    syncUniverse: withCheckWallet(() => {
      return {
        method: syncUniverse,
        argNames: [],
        readonly: false,
      }
    }, WALLET_STATE_CODE.SERVER_ACTIVE),
    newTapdAddr: withCheckWallet(() => {
      return {
        method: newTprAddr,
        argNames: ["asset_id", "amt"],
        readonly: false,
      }
    }, WALLET_STATE_CODE.SERVER_ACTIVE),
    sendTapdAssets: withCheckWallet(() => {
      return {
        method: sendTprAsset,
        argNames: ["tap_addrs", "fee_rate"],
        readonly: false,
      }
    }, WALLET_STATE_CODE.SERVER_ACTIVE),
    createTapdChannel: withCheckWallet(() => {
      return {
        method: fundChannel,
        argNames: ["asset_amount", "asset_id"],
        readonly: false,
      }
    }, WALLET_STATE_CODE.SERVER_ACTIVE),
    addTapdInvoice: withCheckWallet(() => {
      return {
        method: addTprInvoice,
        argNames: ["asset_amount", "asset_id"],
        readonly: false,
      }
    }, WALLET_STATE_CODE.SERVER_ACTIVE),
    sendTapdPayment: withCheckWallet(() => {
      return {
        method: sendTprPayment,
        argNames: ["asset_amount", "asset_id", "payment_request"],
        readonly: false,
      }
    }, WALLET_STATE_CODE.SERVER_ACTIVE),
    queryRateTick: withCheckWallet(() => {
      return {
        method: queryRateTick,
        argNames: [
          "transaction_type",
          "subject_asset_id",
          "subject_asset_mount",
        ],
        readonly: true,
      }
    }, WALLET_STATE_CODE.SERVER_ACTIVE),

    decodeAssetPayReq: withCheckWallet(() => {
      return {
        method: decodeAssetPayReq,
        argNames: ["invoice", "asset_id"],
        readonly: true,
      }
    }, WALLET_STATE_CODE.SERVER_ACTIVE),

    // nwc
    generateLnlink: withCheckWallet(() => {
      return {
        method: generateLnlink,
        argNames: [
          "name",
          "permissions",
          "account_type",
          "social_id",
          "auth_limit",
          "expire_time",
        ],
        readonly: false,
      }
    }, WALLET_STATE_CODE.SERVER_ACTIVE),
    getLnlinkInfo: withCheckWallet(() => {
      return {
        method: getLnlinkInfo,
        argNames: [],
        readonly: true,
      }
    }, [WALLET_STATE_CODE.SERVER_ACTIVE, WALLET_STATE_CODE.RPC_ACTIVE]),
    getLnlinkUserList: withCheckWallet(() => {
      return {
        method: getLnlinkUserList,
        argNames: ["page", "page_size"],
        readonly: true,
      }
    }, [WALLET_STATE_CODE.SERVER_ACTIVE, WALLET_STATE_CODE.RPC_ACTIVE]),
    changeLnLinkUserStatus: withCheckWallet(() => {
      return {
        method: updateLnlinkUserStatus,
        argNames: ["id", "status"],
        readonly: false,
      }
    }, [WALLET_STATE_CODE.SERVER_ACTIVE, WALLET_STATE_CODE.RPC_ACTIVE]),
    getTransactions: withCheckWallet(() => {
      return {
        method: nstGetTransactions,
        argNames: [],
        readonly: true,
      }
    }, [WALLET_STATE_CODE.SERVER_ACTIVE, WALLET_STATE_CODE.RPC_ACTIVE]),
    // lightspark
    getLightSparkBalance: async () => {
      return {
        method: getLightSparkBalance,
        argNames: [],
        readonly: true,
      }
    },
    lightSparkAddFunds: async () => {
      return {
        method: lightsparkAddFunds,
        argNames: [],
        readonly: false,
      }
    },
    lightSparkWithdraw: async () => {
      return {
        method: lightsparkWithdraw,
        argNames: ["withdraw_sats_amt", "to_address"],
        readonly: false,
      }
    },
    lightningSparkReceive: async () => {
      return {
        method: lightsparkReceive,
        argNames: ["sats_amt"],
        readonly: true,
      }
    },
    lightningSparkSend: async () => {
      return {
        method: lightSparkSend,
        argNames: ["invoice"],
        readonly: false,
      }
    },
    getLightningSparkTestInvoice: async () => {
      return {
        method: generateTestSendInvoice,
        argNames: ["sats_amt"],
        readonly: true,
      }
    },
    // litd
    linkStatus: async () => {
      return {
        method: getTerminalStatus,
        argNames: [],
        readonly: true,
      }
    },
    configLink: async () => {
      return {
        method: configTerminal,
        argNames: [],
        readonly: false,
      }
    },
    startLink: async () => {
      return {
        method: startLink,
        argNames: [],
        readonly: false,
      }
    },
    // ai
    aiAssistant: withCheckWallet(() => {
      return {
        method: sendMsgToAgent,
        argNames: ["message"],
        readonly: false,
      }
    }, WALLET_STATE_CODE.SERVER_ACTIVE),
  }
}
module.exports = lndProxy
