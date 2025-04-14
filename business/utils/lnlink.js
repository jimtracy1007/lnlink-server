const { Buffer } = require("node:buffer")
const crypto = require("node:crypto")
const { getConfig } = require("@business/common/getConfig.js")

const config = getConfig()
const { getPublicKey } = require("nostr-tools")

const { LINK_FLASH_SITE_BASE_URI } = config

function stringToFixedBytes(str, length) {
  const hash = crypto.createHash("sha256")
  hash.update(str)
  const hashBytes = hash.digest()
  if (length < hashBytes.length) {
    return hashBytes.slice(0, length)
  }
  else if (length > hashBytes.length) {
    const padding = Buffer.alloc(length - hashBytes.length)
    return Buffer.concat([hashBytes, padding])
  }
  return hashBytes
}
function getFlashAccountRegiter() {
  const sk = stringToFixedBytes(`${LINK_FLASH_SITE_BASE_URI}/`).toString(
    "hex",
  )
  const pk = getPublicKey(sk)
  return {
    sk,
    pk,
  }
}
module.exports = {
  stringToFixedBytes,
  getFlashAccountRegiter,
}
