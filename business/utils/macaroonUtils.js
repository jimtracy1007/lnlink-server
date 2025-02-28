const { Buffer } = require("node:buffer")
const fs = require("node:fs")
const { aesDecrypt, aesEncrypt } = require("./dataUtils")
const { getConfigFilePath } = require("./path")
const wrapperCache = require("./wrapperCache")

function encryptWrapperSK(sk, secret = "wrapper") {
  return aesEncrypt(sk, secret)
}
function decyptWrapperSK(cipherSk, secret = "wrapper") {
  return aesDecrypt(cipherSk, secret)
}
function storeEnctryptAdminMacaroon(bufferMacaroon, secret) {
  wrapperCache.set("adminMacaroon", bufferMacaroon)
  const { macaroonPath } = getConfigFilePath()
  const encryptMacarron = aesEncrypt(
    bufferMacaroon.toString("base64"),
    secret,
  ).toString()
  fs.writeFileSync(macaroonPath, encryptMacarron)
}
function storeEnctryptLoopMacaroon(bufferMacaroon, secret) {
  wrapperCache.set("loopMacaroon", bufferMacaroon)
  const { loopMacaroonPath } = getConfigFilePath()
  const encryptMacarron = aesEncrypt(
    bufferMacaroon.toString("base64"),
    secret,
  ).toString()
  fs.writeFileSync(loopMacaroonPath, encryptMacarron)
}
function storeEnctryptTaprMacaroon(bufferMacaroon, secret) {
  wrapperCache.set("taprootMacaroon", bufferMacaroon)
  const { taprootMacaroonPath } = getConfigFilePath()
  const encryptMacarron = aesEncrypt(
    bufferMacaroon.toString("base64"),
    secret,
  ).toString()
  fs.writeFileSync(taprootMacaroonPath, encryptMacarron)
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

  wrapperCache.set("adminMacaroon", macaroon)
  wrapperCache.set("loopMacaroon", loopMacaroon)
  wrapperCache.set("taprootMacaroon", taprootMacaroon)
}
function getCacheMacaroon() {
  const { lndConfigFilePath } = getConfigFilePath()
  const isInitOwner = fs.existsSync(lndConfigFilePath)
  const adminMacaroon = wrapperCache.get("adminMacaroon")
  const loopMacaroon = wrapperCache.get("loopMacaroon")
  const taprootMacaroon = wrapperCache.get("taprootMacaroon")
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
}
