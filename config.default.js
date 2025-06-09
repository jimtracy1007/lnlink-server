module.exports = {
  // Litd
  LIT_NAME: "jim",
  LIT_NETWORK: "regtest",
  LIT_PORT_LND: 10009,
  LIT_TLSEXTRAIP: "127.0.0.1",
  LIT_TLSEXTRADOMAIN: "localhost",
  LIT_DATA_PATH: "./docker/volumes",

  // Litd.LND
  LND_TLSEXTRADOMAIN: "localhost",
  LND_TLSEXTRAIP: "127.0.0.1",
  LND_DEBUG_LEVEL: "debug",

  // Litd.TaprootAssets
  TAPD_TLSEXTRADOMAIN: "localhost",
  TAPD_TLSEXTRAIP: "127.0.0.1",

  // Litd.Loop
  LOOP_SERVER: "loopserver:10000",

  // Bitcoind Config
  BITCOIND_RPCHOST: "54.92.19.81:18443",
  BITCOIND_RPCUSER: "lnfi_user",
  BITCOIND_RPCPASS: "lnfi_pass12GA",
  BITCOIND_ZMQBLOCK: "tcp://54.92.19.81:28334",
  BITCOIND_ZMQRAWTX: "tcp://54.92.19.81:28335",

  // RGB
  RGB_LISTENING_PORT: 3001,
  RGB_LDK_PEER_LISTENING_PORT: 9736,
  RGB_NETWORK: "regtest",

  // Link
  LINK_GRPC_HOST: "localhost:10009",
  LINK_OWNER: "",
  LINK_NOSTR_RELAY_URI: "wss://relay01.lnfi.network",
  LINK_OFFICIAL_RELAY_URI: "wss://relay01.lnfi.network",
  LINK_NO_TLS: 0,
  LINK_DEBUG: true,
  LINK_NOSTR_NODE_HOST: "54.92.19.81:9735",
  LINK_NOSTR_NODE_NPUBKEY:
    "03e930877b96563d8b32ff6521410e6329a1bab766881386d771e718ac17c38a5d",
  LINK_LNFI_NODE_API_BASE_URL: "https://dev-node-api.unift.xyz",
  LINK_LNFI_NODE_SITE_URL: "https://devoflnnode.unift.xyz",
  // LINK_LNFI_NODE_SITE_URL: "http://localhost:3021/#/",
  LINK_UNISERVE_SERVER_HOST: "54.92.19.81:10009",
  LINK_ORACLE_SERVER_HOST: "bridge-oracle.ln.exchange:443",
  LINK_FLASH_SITE_BASE_URI: "https://devofflash.unift.xyz",
}
