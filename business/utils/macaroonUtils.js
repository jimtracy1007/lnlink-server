const { Buffer } = require("node:buffer")
const fs = require("node:fs")
const { aesDecrypt, aesEncrypt } = require("./dataUtils")
const linkCache = require("./linkCache")
const { getConfigFilePath } = require("./path")

function encryptWrapperSK(sk, secret = "link") {
  return aesEncrypt(sk, secret)
}
function decyptWrapperSK(cipherSk, secret = "link") {
  return aesDecrypt(cipherSk, secret)
}
function storeEnctryptAdminMacaroon(bufferMacaroon, secret) {
  linkCache.set("adminMacaroon", bufferMacaroon)
  const { macaroonPath } = getConfigFilePath()
  const encryptMacarron = aesEncrypt(
    bufferMacaroon.toString("base64"),
    secret,
  ).toString()
  fs.writeFileSync(macaroonPath, encryptMacarron)
}
function storeEnctryptLoopMacaroon(bufferMacaroon, secret) {
  linkCache.set("loopMacaroon", bufferMacaroon)
  const { loopMacaroonPath } = getConfigFilePath()
  const encryptMacarron = aesEncrypt(
    bufferMacaroon.toString("base64"),
    secret,
  ).toString()
  fs.writeFileSync(loopMacaroonPath, encryptMacarron)
}
function storeEnctryptTaprMacaroon(bufferMacaroon, secret) {
  linkCache.set("taprootMacaroon", bufferMacaroon)
  const { taprootMacaroonPath } = getConfigFilePath()
  const encryptMacarron = aesEncrypt(
    bufferMacaroon.toString("base64"),
    secret,
  ).toString()
  fs.writeFileSync(taprootMacaroonPath, encryptMacarron)
}
function isTaprMacaroonExist() {
  const { taprootMacaroonPath } = getConfigFilePath()
  return fs.existsSync(taprootMacaroonPath)
}
function getTaprMacaroon(secret) {
  const { taprootMacaroonPath } = getConfigFilePath()
  if (!fs.existsSync(taprootMacaroonPath)) {
    return null
  }
  const encryptedMacaroon = fs.readFileSync(taprootMacaroonPath, "utf8")
  const decryptedMacaroon = aesDecrypt(encryptedMacaroon, secret)
  return Buffer.from(decryptedMacaroon, "base64")
}
function getMacaroon(secret) {
  const { macaroonPath } = getConfigFilePath()
  if (!fs.existsSync(macaroonPath)) {
    return null
  }
  const encryptedMacaroon = fs.readFileSync(macaroonPath, "utf8")
  const decryptedMacaroon = aesDecrypt(encryptedMacaroon, secret)
  return Buffer.from(decryptedMacaroon, "base64")
}
function getLoopMacaroon(secret) {
  const { loopMacaroonPath } = getConfigFilePath()
  if (!fs.existsSync(loopMacaroonPath)) {
    return null
  }
  const encryptedMacaroon = fs.readFileSync(loopMacaroonPath, "utf8")
  const decryptedMacaroon = aesDecrypt(encryptedMacaroon, secret)
  return Buffer.from(decryptedMacaroon, "base64")
}
function setCacheMacaroon(secret) {
  const macaroon = getMacaroon(secret)
  const loopMacaroon = getLoopMacaroon(secret)
  const taprootMacaroon = getTaprMacaroon(secret)

  linkCache.set("adminMacaroon", macaroon)
  linkCache.set("loopMacaroon", loopMacaroon)
  linkCache.set("taprootMacaroon", taprootMacaroon)
}
function getCacheMacaroon() {
  const { lndConfigFilePath } = getConfigFilePath()
  const isInitOwner = fs.existsSync(lndConfigFilePath)
  const adminMacaroon = linkCache.get("adminMacaroon")
  const loopMacaroon = linkCache.get("loopMacaroon")
  const taprootMacaroon = linkCache.get("taprootMacaroon")
  return {
    isInitOwner,
    isMacaroonDecrypted: !!adminMacaroon?.toString("hex"),
    adminMacaroon: adminMacaroon?.toString("hex") ? adminMacaroon : "",
    loopMacaroon: loopMacaroon?.toString("hex") ? loopMacaroon : "",
    taprootMacaroon: taprootMacaroon?.toString("hex") ? taprootMacaroon : "",
  }
}

module.exports = {
  encryptWrapperSK,
  decyptWrapperSK,
  storeEnctryptAdminMacaroon,
  storeEnctryptLoopMacaroon,
  storeEnctryptTaprMacaroon,
  getTaprMacaroon,
  getMacaroon,
  getLoopMacaroon,
  setCacheMacaroon,
  getCacheMacaroon,
  isTaprMacaroonExist,
}
