const { Buffer } = require("node:buffer")
const crypto = require("node:crypto")
const { getConfig } = require("@business/common/getConfig.js")

const { getPublicKey } = require("nostr-tools")
const linkCache = require("./linkCache.js")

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
  const sk = stringToFixedBytes(`${getConfig().LINK_FLASH_SITE_BASE_URL}/`).toString(
    "hex",
  )
  const pk = getPublicKey(sk)
  return {
    sk,
    pk,
  }
}
function getReadOnlyAccountSk() {
  const cacheReadOnlyAccountSk = linkCache.get("readOnlyAccountSk")
  if (cacheReadOnlyAccountSk) {
    return cacheReadOnlyAccountSk
  }
  const sk = stringToFixedBytes(`${getConfig().LINK_OWNER}`).toString("hex")
  linkCache.set("readOnlyAccountSk", sk)
  return sk
}
module.exports = {
  stringToFixedBytes,
  getFlashAccountRegiter,
  getReadOnlyAccountSk,
}
