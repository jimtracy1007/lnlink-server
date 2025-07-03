const path = require("node:path")
const appRoot = require("app-root-path")
const defaultConfig = {
  LND_RPC_PORT: 10009,
  LND_PEER_LISTEN_PORT: 9735,
  RGB_LISTENING_PORT: 3001,
  RGB_LDK_PEER_LISTENING_PORT: 9736,
  LINK_HTTP_PORT: 8090,
  LINK_NAME: "link",
  LINK_DEBUG: true,
  ENABLE_TOR: true,
  BINARY_PATH: "",
  LINK_DATA_PATH: "./docker/volumes",
  LINK_FLASH_SITE_BASE_URL: "https://devofflash.unift.xyz",
  LINK_LNFI_NODE_SITE_URL: "https://devoflnnode.unift.xyz",
  LINK_OWNER: "",
  SETTING_FILE_PATH: path.join(appRoot.path, "./setting.json"),
}

module.exports = defaultConfig
