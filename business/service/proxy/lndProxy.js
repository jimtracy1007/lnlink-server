const { getLightningService, getWalletService } = require("../../common/index.js")

const { sendMsgToAgent } = require("../aiService.js")

const {
  getLightSparkBalance,
  lightsparkAddFunds,
  lightsparkWithdraw,
  lightsparkSend,
  lightsparkReceive,
  generateTestSendInvoice,
} = require("../lightsparkService.js")

const { startTerminal, getTerminalStatus, configTerminal } = require("../litdService.js")

const {
  send,
  receive,
  getNSTNodeInfo,
  getNSTChannelList,
  nstOpenChannel,
  nstGenseed,
  nstInitWallet,
  nstSendCoins,
  nstCloseChannel,
  nstConnectPeer,
  nstUnlock,
  nstBakeNode,
  nstSignMessage,
  nstVerifyMessage,
  nstGetTransactions,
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
  bakeTaprootMacaroon,
  sendTprAsset,
  syncUniverse,
  fundChannel,
  addInvoice: addTprInvoice,
  sendPayment: sendTprPayment,
  queryRateTick,
} = require("../tapdService.js")

async function checkWallet() {
  const { walletStateService } = getWalletService()
  const ret = await walletStateService.getState()
  if (!Number(ret?.state)) {
    throw new Error("You need to initwallet first.")
  }
}

function withCheckWallet(method) {
  return async (...args) => {
    await checkWallet()
    return await method(...args)
  }
}

function lndProxy() {
  return {
    unlock: async () => {
      return {
        method: nstUnlock,
        argNames: ["wallet_password"],
        readonly: false,
      }
    },
    walletbalance: withCheckWallet(() => {
      return {
        method: getLightningService().walletBalance,
        argNames: [],
        readonly: true,
      }
    }),
    newaddress: withCheckWallet(() => {
      return {
        method: getLightningService().newAddress,
        argNames: ["type"],
        readonly: true,
      }
    }),
    addinvoice: withCheckWallet(() => {
      return {
        method: getLightningService().addInvoice,
        argNames: ["invoice"],
        readonly: false,
      }
    }),
    decodepayreq: withCheckWallet(() => {
      return {
        method: getLightningService().decodePayReq,
        argNames: ["pay_req"],
        readonly: true,
      }
    }),
    sendpayment: withCheckWallet(() => {
      return {
        method: getLightningService().sendPaymentSync,
        argNames: ["payment_request"],
        readonly: false,
      }
    }),
    openchannel: withCheckWallet(() => {
      return {
        method: getLightningService().openChannelSync,
        argNames: [
          "node_pubkey",
          "local_funding_amount",
          "push_sat",
          "private",
          "min_htlc_msat",
          "remote_csv_delay",
          "min_confs",
          "spend_unconfirmed",
          "close_address",
        ],
        readonly: false,
      }
    }),
    closechannel: withCheckWallet(() => {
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
    }),
    listchannels: withCheckWallet(() => {
      return {
        method: getLightningService().listChannels,
        argNames: [],
        readonly: true,
      }
    }),
    connectpeer: withCheckWallet(() => {
      return {
        method: nstConnectPeer,
        argNames: ["pubkey", "host", "perm", "timeout"],
        readonly: false,
      }
    }),
    // send to nostrassets
    send: withCheckWallet(() => {
      return {
        method: send,
        argNames: ["invoice"],
        readonly: false,
      }
    }),
    // receive from nostrassets
    receive: withCheckWallet(() => {
      return {
        method: receive,
        argNames: ["memo", "value"],
        readonly: false,
      }
    }),
    getinfo: async () => {
      return {
        method: getNSTNodeInfo,
        argNames: [],
        readonly: true,
      }
    },
    getnstchannels: async () => {
      return {
        method: getNSTChannelList,
        argNames: [],
        readonly: true,
      }
    },
    nstopenchannel: async () => {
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
    },
    nstgenseed: async () => {
      return {
        method: nstGenseed,
        argNames: [],
        readonly: false,
      }
    },
    nstinitwallet: async () => {
      return {
        method: nstInitWallet,
        argNames: ["password", "withinfo", "cipher_seed_mnemonic"],
        readonly: false,
      }
    },
    nstsendcoins: async () => {
      return {
        method: nstSendCoins,
        argNames: ["addr", "amount", "sat_per_vbyte", "send_all"],
        readonly: false,
      }
    },
    nstsignmessage: async () => {
      return {
        method: nstSignMessage,
        argNames: ["msg"],
        readonly: false,
      }
    },
    nstverifymessage: async () => {
      return {
        method: nstVerifyMessage,
        argNames: ["msg", "signature"],
        readonly: false,
      }
    },
    nstbakenode: async () => {
      return {
        method: nstBakeNode,
        argNames: [],
        readonly: false,
      }
    },
    // taprootassets
    nstenabletpr: async () => {
      return {
        method: bakeTaprootMacaroon,
        argNames: ["secret", "origin_secret"],
        readonly: false,
      }
    },
    nsttprsyncuniverse: async () => {
      return {
        method: syncUniverse,
        argNames: [],
        readonly: false,
      }
    },

    nstnewtpraddr: async () => {
      return {
        method: newTprAddr,
        argNames: ["asset_id", "amt"],
        readonly: false,
      }
    },
    nstsendtprasset: async () => {
      return {
        method: sendTprAsset,
        argNames: ["tap_addrs", "fee_rate"],
        readonly: false,
      }
    },
    nstcreatetprchannel: async () => {
      return {
        method: fundChannel,
        argNames: ["asset_amount", "asset_id"],
        readonly: false,
      }
    },
    nstaddtprinvoice: async () => {
      return {
        method: addTprInvoice,
        argNames: ["asset_amount", "asset_id"],
        readonly: false,
      }
    },
    nstsendtprpayment: async () => {
      return {
        method: sendTprPayment,
        argNames: ["asset_amount", "asset_id", "payment_request"],
        readonly: false,
      }
    },
    nstqueryratetick: async () => {
      return {
        method: queryRateTick,
        argNames: [
          "transaction_type",
          "subject_asset_id",
          "subject_asset_mount",
        ],
        readonly: true,
      }
    },
    nstgetlnlinkinfo: async () => {
      return {
        method: getLnlinkInfo,
        argNames: [],
        readonly: true,
      }
    },
    nstgenratelnlink: async () => {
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
    },
    nstgetlnlinkuserlist: async () => {
      return {
        method: getLnlinkUserList,
        argNames: ["page", "pageSize"],
        readonly: true,
      }
    },
    nstchangelineuserstatus: async () => {
      return {
        method: updateLnlinkUserStatus,
        argNames: ["id", "status"],
        readonly: false,
      }
    },
    nstgettransactions: async () => {
      return {
        method: nstGetTransactions,
        argNames: [],
        readonly: true,
      }
    },
    getlightningsparkbalance: async () => {
      return {
        method: getLightSparkBalance,
        argNames: [],
        readonly: true,
      }
    },
    lightsparkaddfunds: async () => {
      return {
        method: lightsparkAddFunds,
        argNames: [],
        readonly: false,
      }
    },
    lightsparkwithdraw: async () => {
      return {
        method: lightsparkWithdraw,
        argNames: ["withdraw_sats_amt", "to_address"],
        readonly: false,
      }
    },
    lightningsparkreceive: async () => {
      return {
        method: lightsparkReceive,
        argNames: ["sats_amt"],
        readonly: true,
      }
    },
    lightningsparksend: async () => {
      return {
        method: lightsparkSend,
        argNames: ["invoice"],
        readonly: false,
      }
    },
    getlightningsparktestinvoice: async () => {
      return {
        method: generateTestSendInvoice,
        argNames: ["sats_amt"],
        readonly: true,
      }
    },
    linkstatus: async () => {
      return {
        method: getTerminalStatus,
        argNames: [],
        readonly: true,
      }
    },
    configlink: async () => {
      return {
        method: configTerminal,
        argNames: [],
        readonly: false,
      }
    },
    startlink: async () => {
      return {
        method: startTerminal,
        argNames: [],
        readonly: false,
      }
    },
    aiassistant: async () => {
      return {
        method: sendMsgToAgent,
        argNames: ["message"],
        readonly: false,
      }
    },
  }
}
module.exports = lndProxy
