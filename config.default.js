module.exports = {
  // Litd
  LIT_NAME: "link",
  LIT_NETWORK: "regtest",
  LIT_ENABLE_TOR: true,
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
  BITCOIND_RPCHOST: "34.84.66.29:18443",
  BITCOIND_RPCUSER: "lnfi_user",
  BITCOIND_RPCPASS: "lnfi_pass12GA",
  BITCOIND_ZMQBLOCK: "tcp://34.84.66.29:28334",
  BITCOIND_ZMQRAWTX: "tcp://34.84.66.29:28335",

  // RGB
  RGB_LISTENING_PORT: 3001,
  RGB_LDK_PEER_LISTENING_PORT: 9736,
  RGB_BITCOIND_RPCHOST: "34.84.66.29:18443",
  RGB_BITCOIND_RPCUSER: "lnfi_user",
  RGB_BITCOIND_RPCPASS: "lnfi_pass12GA",
  RGB_NETWORK: "regtest",
  RGB_ELECTRS_HOST: "34.84.66.29:50001",
  RGB_PROXY_ENDPOINT: "rpc://34.84.66.29:5000/json-rpc",
  RGB_REMOTE_NODE_PUBKEY: "031eb3863cfab3a41dcc5107df4eecc4a1fb118c2a71618b33e0a073d10fb3f10b",
  RGB_REMOTE_NODE_HOST: "34.84.66.29:9736",

  // Link
  LINK_GRPC_HOST: "localhost:10009",
  LINK_OWNER: "",
  LINK_NOSTR_RELAY_URI: "wss://relay01.lnfi.network",
  LINK_OFFICIAL_RELAY_URI: "wss://relay01.lnfi.network",
  LINK_NO_TLS: 0,
  LINK_DEBUG: true,
  LINK_NOSTR_NODE_HOST: "regtest.lnfi.network:9735",
  LINK_NOSTR_NODE_NPUBKEY: "027d2f1be71dc24c60b15070489d4ef274dd6aac236d02c67c76d6935defba56a6",
  LINK_LNFI_NODE_API_BASE_URL: "https://dev-node-api.unift.xyz",
  LINK_LNFI_NODE_SITE_URL: "https://devoflnnode.unift.xyz",
  // LINK_LNFI_NODE_SITE_URL: "http://localhost:3021/#/",
  LINK_UNISERVE_SERVER_HOST: "regtest.lnfi.network:10009",
  LINK_ORACLE_SERVER_HOST: "bridge-oracle.ln.exchange:443",
  LINK_FLASH_SITE_BASE_URI: "https://devofflash.unift.xyz",
}
