const { Buffer } = require("node:buffer")
const CryptoJS = require("crypto-js")
const Decimal = require("decimal.js")
const Long = require("long")

function isHex(str) {
  return /^[0-9A-F]+$/i.test(str)
}
function isNumeric(n) {
  return !Number.isNaN(Number(n))
}
function isBase64(str) {
  try {
    return Buffer.from(str, "base64").toString("base64") === str
  }
  catch (e) {
    console.log("isBase64 error", e.message)
    return false
  }
}
function isBuffer(obj) {
  return Buffer.isBuffer(obj)
}
function hexToBase64(hexStr) {
  return Buffer.from(hexStr, "hex").toString("base64")
}
function base64ToHex(base64Str) {
  return Buffer.from(base64Str, "base64").toString("hex")
}
function bytesToTxHash(bytes) {
  if (!bytes.length) {
    return ""
  }
  const hexString = bytes.reduce(
    (result, byte) => result + byte.toString(16).padStart(2, "0"),
    "",
  )
  const txHash = hexString
    .match(/.{1,2}/g)
    .reverse()
    .join("")
  return txHash
}
function convertBuffers(obj, key) {
  if (Array.isArray(obj)) {
    return obj.map(convertBuffers)
  }
  else if (typeof obj === "object" && obj) {
    if (Buffer.isBuffer(obj)) {
      if (key && key.includes("txid")) {
        const buffer = Buffer.from(obj)
        return bytesToTxHash(Array.from(buffer))
      }
      const buffer = Buffer.from(obj)
      return buffer.toString("hex")
    }
    if (obj.low !== undefined) {
      return new Long(obj.low, obj.high).toString()
    }
    else {
      const result = {}
      Object.keys(obj).forEach((key) => {
        result[key] = convertBuffers(obj[key], key)
      })
      return result
    }
  }
  else {
    return obj
  }
}
function convertHexObjToBase64Obj(obj) {
  if (Array.isArray(obj)) {
    return obj.map(convertHexObjToBase64Obj)
  }
  else if (obj) {
    if (typeof obj === "string") {
      if (isNumeric(obj)) {
        return Number(obj)
      }
      if (isHex(obj)) {
        const buffer = Buffer.from(obj, "hex")
        return buffer
      }
      if (isBase64(obj)) {
        return obj
      }
      return obj
    }
    if (typeof obj === "object") {
      const result = {}
      Object.keys(obj).forEach((key) => {
        result[key] = convertHexObjToBase64Obj(obj[key])
      })
      return result
    }
    return obj
  }
  else {
    return obj
  }
}
function formatJson(json) {
  let formatted = ""
  let indent = 0
  let inString = false
  for (let i = 0; i < json.length; i++) {
    const char = json[i]
    if (inString && char === inString && json[i - 1] !== "\\") {
      inString = false
    }
    else if (!inString && (char === "\"" || char === "'")) {
      inString = char
    }
    else if (!inString && (char === " " || char === "\t")) {
      continue
    }
    if (!inString && char === "{") {
      indent++
      formatted += `${char}\n${"\t".repeat(indent)}`
    }
    else if (!inString && char === "}") {
      indent--
      formatted += `\n${"\t".repeat(indent)}${char}`
    }
    else if (!inString && char === ",") {
      formatted += `${char}\n${"\t".repeat(indent)}`
    }
    else {
      formatted += char
    }
  }
  return formatted
}

function aesEncrypt(data, secret) {
  return CryptoJS.AES.encrypt(data, secret).toString()
}

function aesDecrypt(cipherText, secret) {
  const bytes = CryptoJS.AES.decrypt(cipherText, secret)
  const originalText = bytes.toString(CryptoJS.enc.Utf8)
  return originalText
}
function filterParams(params) {
  const requestParams = {}

  for (const key in params) {
    if (params[key] !== undefined) {
      requestParams[key] = params[key]
    }
  }

  return requestParams
}
function satsToTaprootAssetByRate(sats, feeRate) {
  const coefficient = feeRate.coefficient
  const scale = feeRate.scale

  const satsToBTC = new Decimal(sats).div(100000000)

  const tprAssetAmt = satsToBTC.mul(new Decimal(coefficient).div(10 ** scale))

  return tprAssetAmt.toString()
}
module.exports = {
  isHex,
  isNumeric,
  isBase64,
  isBuffer,
  hexToBase64,
  base64ToHex,
  bytesToTxHash,
  convertBuffers,
  convertHexObjToBase64Obj,
  formatJson,
  aesEncrypt,
  aesDecrypt,
  filterParams,
  satsToTaprootAssetByRate,
}
