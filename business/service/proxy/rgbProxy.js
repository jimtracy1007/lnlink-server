const {
  closeChannel,
  connectPeer,
  createInvoice,
  createRgbInvoice,
  decodeLnInvoice,
  decodeRgbInvoice,
  disconnectPeer,
  genSeed,
  getBTCBalance,
  getCombinedNodeInfo,
  getNodeState,
  initWallet,
  listChannels,
  listPeers,
  newAddress,
  openChannel,
  payInvoice,
  payRgbInvoice,
  restartRGB,
  sendBTC,
  startRGB,
  stopRGB,
  unlockNode,
} = require("../rgb")

function rgbProxy() {
  return {
    // ---node manager
    startRGB: async () => {
      return {
        method: startRGB,
        argNames: [],
        readonly: false,
      }
    },
    stopRGB: async () => {
      return {
        method: stopRGB,
        argNames: [],
        readonly: false,
      }
    },
    restartRGB: async () => {
      return {
        method: restartRGB,
        argNames: [],
        readonly: false,
      }
    },
    getState: async () => {
      return {
        method: getNodeState,
        argNames: [],
        readonly: true,
      }
    },
    // ---onchain
    getInfo: async () => {
      return {
        method: getCombinedNodeInfo,
        argNames: [],
        readonly: true,
      }
    },
    genseed: async () => {
      return {
        method: genSeed,
        argNames: ["password"],
        readonly: false,
      }
    },
    unlock: async () => {
      return {
        method: unlockNode,
        argNames: ["password"],
        readonly: false,
      }
    },
    initWallet: async () => {
      return {
        method: initWallet,
        argNames: ["password"],
        readonly: false,
      }
    },
    walletBalance: async () => {
      return {
        method: getBTCBalance,
        argNames: [],
        readonly: true,
      }
    },
    newAddress: async () => {
      return {
        method: newAddress,
        argNames: [],
        readonly: false,
      }
    },
    sendCoins: async () => {
      return {
        method: sendBTC,
        argNames: ["address", "amount"],
        readonly: false,
      }
    },
    // ---assets & channels
    newRgbInvoice: async () => {
      return {
        method: createRgbInvoice,
        argNames: ["asset_id"],
        readonly: false,
      }
    },
    payRgbInvoice: async () => {
      return {
        method: payRgbInvoice,
        argNames: ["invoice"],
        readonly: false,
      }
    },
    decodeRgbInvoice: async () => {
      return {
        method: decodeRgbInvoice,
        argNames: ["invoice"],
        readonly: true,
      }
    },
    // peer_pubkey_and_opt_addr is a string, like "030000000000000000000000000000000000000000000000000000000000000000@127.0.0.1:9735"
    connectPeer: async () => {
      return {
        method: connectPeer,
        argNames: ["peer_pubkey_and_opt_addr"],
        readonly: false,
      }
    },
    disconnectPeer: async () => {
      return {
        method: disconnectPeer,
        argNames: ["peer_pubkey"],
        readonly: false,
      }
    },
    listPeers: async () => {
      return {
        method: listPeers,
        argNames: [],
        readonly: true,
      }
    },
    listChannels: async () => {
      return {
        method: listChannels,
        argNames: [],
        readonly: true,
      }
    },
    openChannel: async () => {
      return {
        method: openChannel,
        argNames: ["peer_pubkey_and_opt_addr"],
        readonly: false,
      }
    },
    closeChannel: async () => {
      return {
        method: closeChannel,
        argNames: ["channel_id", "peer_pubkey"],
        readonly: false,
      }
    },
    // ---lightning
    addInvoice: async () => {
      return {
        method: createInvoice,
        argNames: [],
        readonly: false,
      }
    },
    payInvoice: async () => {
      return {
        method: payInvoice,
        argNames: ["invoice"],
        readonly: false,
      }
    },
    decodeLnInvoice: async () => {
      return {
        method: decodeLnInvoice,
        argNames: ["invoice"],
        readonly: true,
      }
    },
  }
}

module.exports = rgbProxy
