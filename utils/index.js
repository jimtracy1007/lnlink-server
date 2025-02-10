const Long = require("long");
const fs = require("fs");
const path = require("path");
const wrapperCache = require("./nodeCache");
const CryptoJS = require("crypto-js");
const { default: Decimal } = require("decimal.js");
function isHex(str) {
  return /^[0-9A-Fa-f]+$/g.test(str);
}
function isNumeric(n) {
  return !Number.isNaN(Number(n));
}
function isBase64(str) {
  try {
    return Buffer.from(str, "base64").toString("base64") === str;
  } catch (err) {
    return false;
  }
}
function isBuffer(obj) {
  return Buffer.isBuffer(obj);
}
function hexToBase64(hexStr) {
  return Buffer.from(hexStr, "hex").toString("base64");
}
function base64ToHex(base64Str) {
  return Buffer.from(base64Str, "base64").toString("hex");
}
function bytesToTxHash(bytes) {
  if (!bytes.length) {
    return "";
  }
  const hexString = bytes.reduce(
    (result, byte) => result + byte.toString(16).padStart(2, "0"),
    ""
  );
  const txHash = hexString
    .match(/.{1,2}/g)
    .reverse()
    .join("");
  return txHash;
}
function convertBuffers(obj, key) {
  if (Array.isArray(obj)) {
    return obj.map(convertBuffers);
  } else if (typeof obj === "object" && obj) {
    if (Buffer.isBuffer(obj)) {
      if (key && key.includes("txid")) {
        const buffer = Buffer.from(obj);
        return bytesToTxHash(Array.from(buffer));
      }
      const buffer = Buffer.from(obj);
      return buffer.toString("hex");
    }
    if (obj.low !== undefined) {
      return new Long(obj.low, obj.high).toString();
    } else {
      const result = {};
      Object.keys(obj).forEach((key) => {
        result[key] = convertBuffers(obj[key], key);
      });
      return result;
    }
  } else {
    return obj;
  }
}
function convertHexObjToBase64Obj(obj) {
  if (Array.isArray(obj)) {
    return obj.map(convertHexObjToBase64Obj);
  } else if (!!obj) {
    if (typeof obj === "string") {
      if (isNumeric(obj)) {
        return Number(obj);
      }
      if (isHex(obj)) {
        const buffer = Buffer.from(obj, "hex");
        return buffer;
      }
      if (isBase64(obj)) {
        return obj;
      }
      return obj;
    }
    if (typeof obj === "object") {
      const result = {};
      Object.keys(obj).forEach((key) => {
        result[key] = convertHexObjToBase64Obj(obj[key]);
      });
      return result;
    }
    return obj;
  } else {
    return obj;
  }
}

function sendResponse(res, code, message, data) {
  const response = { code, message, data };
  res.json(response);
}
function sleep(time = 1000) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(true);
    }, Number(time));
  });
}
const formatJson = (json) => {
  let formatted = "";
  let indent = 0;
  let inString = false;
  for (let i = 0; i < json.length; i++) {
    const char = json[i];
    if (inString && char === inString && json[i - 1] !== "\\") {
      inString = false;
    } else if (!inString && (char === '"' || char === "'")) {
      inString = char;
    } else if (!inString && (char === " " || char === "\t")) {
      continue;
    }
    if (!inString && char === "{") {
      indent++;
      formatted += char + "\n" + "\t".repeat(indent);
    } else if (!inString && char === "}") {
      indent--;
      formatted += "\n" + "\t".repeat(indent) + char;
    } else if (!inString && char === ",") {
      formatted += char + "\n" + "\t".repeat(indent);
    } else {
      formatted += char;
    }
  }
  return formatted;
};

const getConfigFilePath = () => {
  const baseUrl = `../docker/volumes/${process.env.SERVICENAME}/wrapper`;
  if (!fs.existsSync(path.join(__dirname, baseUrl))) {
    fs.mkdirSync(path.join(__dirname, baseUrl), { recursive: true });
  }
  const relativeConfigPath =
    process.env.CUR_ENV === "local"
      ? path.join(
          __dirname,
          `../docker/volumes/${process.env.SERVICENAME}/wrapper/lnNodeConfig.json`
        )
      : "/wrapper/lnNodeConfig.json";
  const relativeMacaroonPath =
    process.env.CUR_ENV === "local"
      ? path.join(
          __dirname,
          `../docker/volumes/${process.env.SERVICENAME}/wrapper/admin.macaroon`
        )
      : "/wrapper/admin.macaroon";

  const loopMacaroonPath =
    process.env.CUR_ENV === "local"
      ? path.join(
          __dirname,
          `../docker/volumes/${process.env.SERVICENAME}/wrapper/loop.macaroon`
        )
      : "/wrapper/loop.macaroon";
  const originTaprootMacaroonPath =
    process.env.CUR_ENV === "local"
      ? path.join(
          __dirname,
          `../docker/volumes/${process.env.SERVICENAME}/tapd/data/${process.env.NETWORK}/admin.macaroon`
        )
      : `/tapd/data/${process.env.NETWORK}/admin.macaroon`;
  const taprootMacaroonPath =
    process.env.CUR_ENV === "local"
      ? path.join(
          __dirname,
          `../docker/volumes/${process.env.SERVICENAME}/wrapper/taproot.macaroon`
        )
      : "/wrapper/taproot.macaroon";
  const relativeTlsCertPath =
    process.env.CUR_ENV === "local"
      ? path.join(
          __dirname,
          `../docker/volumes/${process.env.SERVICENAME}/lnd/tls.cert`
        )
      : "/lnd/tls.cert";
  const lndConfigFilePath =
    process.env.LND_CONFIG_FILE_PATH || relativeConfigPath;
  const macaroonPath = process.env.MACAROON_FILE_PATH || relativeMacaroonPath;

  const certFilePath = !!Number(process.env.NO_TLS)
    ? ""
    : process.env.CERT_FILE_PATH || relativeTlsCertPath;

  const channelBackupPath =
    process.env.CUR_ENV === "local"
      ? path.join(
          __dirname,
          `../docker/volumes/${process.env.SERVICENAME}/wrapper/channel-all.bak`
        )
      : "/wrapper/channel-all.bak";
  const lndNodeOriginPath =
    process.env.CUR_ENV === "local"
      ? path.join(__dirname, `../docker/volumes/${process.env.SERVICENAME}/lnd`)
      : "/lnd";
  const targetNodeBackupPath =
    process.env.CUR_ENV === "local"
      ? path.join(
          __dirname,
          `../docker/volumes/${process.env.SERVICENAME}/wrapper/lnd_backup.tar.gz`
        )
      : "/wrapper/lnd_backup.tar.gz";
  const basePath =
    process.env.CUR_ENV === "local"
      ? path.join(__dirname, `../docker/volumes/${process.env.SERVICENAME}`)
      : "/";
  return {
    lndConfigFilePath,
    macaroonPath,
    taprootMacaroonPath,
    originTaprootMacaroonPath,
    loopMacaroonPath,
    certFilePath,
    channelBackupPath,
    lndNodeOriginPath,
    targetNodeBackupPath,
    basePath,
  };
};

/* const getLoopFilePath = () => {
  const loopMacaroonPath = process.env.CUR_ENV === 'local' ? path.join(__dirname, `../docker/volumes/${process.env.SERVICENAME}/loop/${process.env.NETWORK}/loop.macaroon`) : '/loop/${process.env.NETWORK}/loop.macaroon'
  const loopCertfilePath = process.env.CUR_ENV === 'local' ? path.join(__dirname, `../docker/volumes/${process.env.SERVICENAME}/lit/tls.cert`) : '/lit/tls.cert';
  //const loopCertfilePath = '/Users/wjl/Documents/gamichi/2024/loop/regtest/lndclient/tls.cert';
  return {
    loopMacaroonPath,
    loopCertfilePath
  }
} */
const getMempoolBaseUrl = (network) => {
  const NETWORK = network || process.env.NETWORK;
  const baseURl =
    NETWORK === "testnet"
      ? "https://mempool.space/testnet/api"
      : "https://mempool.space/api";
  return baseURl;
};
const getDbPath = () => {
  const relativeConfigPath =
    process.env.CUR_ENV === "local"
      ? path.join(
          __dirname,
          `../docker/volumes/${process.env.SERVICENAME}/wrapper/wrapper.db`
        )
      : "/wrapper/wrapper.db";
  const dbPath = process.env.WRAPPER_DB_PATH || relativeConfigPath;
  return dbPath;
};
const getCacheMacaroon = () => {
  const { lndConfigFilePath } = getConfigFilePath();
  const isInitOwner = fs.existsSync(lndConfigFilePath);
  const adminMacaroon = wrapperCache.get("adminMacaroon");
  const loopMacaroon = wrapperCache.get("loopMacaroon");
  const taprootMacaroon = wrapperCache.get("taprootMacaroon");
  return {
    isInitOwner: isInitOwner,
    isMacaroonDecrypted: adminMacaroon?.toString("hex") ? true : false,
    adminMacaroon: adminMacaroon?.toString("hex") ? adminMacaroon : "",
    loopMacaroon: loopMacaroon?.toString("hex") ? loopMacaroon : "",
    taprootMacaroon: taprootMacaroon?.toString("hex") ? taprootMacaroon : "",
  };
};

const aesEncrypt = (data, secret) => {
  return CryptoJS.AES.encrypt(data, secret).toString();
};

const aesDecrypt = (cipherText, secret) => {
  const bytes = CryptoJS.AES.decrypt(cipherText, secret);
  const originalText = bytes.toString(CryptoJS.enc.Utf8);
  return originalText;
};

const encryptWrapperSK = (sk, secret = "wrapper") => {
  return aesEncrypt(sk, secret);
};
const decyptWrapperSK = (cipherSk, secret = "wrapper") => {
  return aesDecrypt(cipherSk, secret);
};
const storeEnctryptAdminMacaroon = (bufferMacaroon, secret) => {
  wrapperCache.set("adminMacaroon", bufferMacaroon);
  const { macaroonPath } = getConfigFilePath();
  const encryptMacarron = aesEncrypt(
    bufferMacaroon.toString("base64"),
    secret
  ).toString();
  fs.writeFileSync(macaroonPath, encryptMacarron);
};
const storeEnctryptLoopMacaroon = (bufferMacaroon, secret) => {
  wrapperCache.set("loopMacaroon", bufferMacaroon);
  const { loopMacaroonPath } = getConfigFilePath();
  const encryptMacarron = aesEncrypt(
    bufferMacaroon.toString("base64"),
    secret
  ).toString();
  fs.writeFileSync(loopMacaroonPath, encryptMacarron);
};
const storeEnctryptTaprMacaroon = (bufferMacaroon, secret) => {
  wrapperCache.set("taprootMacaroon", bufferMacaroon);
  const { taprootMacaroonPath } = getConfigFilePath();
  const encryptMacarron = aesEncrypt(
    bufferMacaroon.toString("base64"),
    secret
  ).toString();
  fs.writeFileSync(taprootMacaroonPath, encryptMacarron);
};
const getTaprMacaroon = (secret) => {
  const { taprootMacaroonPath } = getConfigFilePath();
  if (!fs.existsSync(taprootMacaroonPath)) {
    return null;
  }
  const encryptedMacaroon = fs.readFileSync(taprootMacaroonPath, "utf8");
  const decryptedMacaroon = aesDecrypt(encryptedMacaroon, secret);
  return Buffer.from(decryptedMacaroon, "base64");
};
const getMacaroon = (secret) => {
  const { macaroonPath } = getConfigFilePath();
  if (!fs.existsSync(macaroonPath)) {
    return null;
  }
  const encryptedMacaroon = fs.readFileSync(macaroonPath, "utf8");
  const decryptedMacaroon = aesDecrypt(encryptedMacaroon, secret);
  return Buffer.from(decryptedMacaroon, "base64");
};
const getLoopMacaroon = (secret) => {
  const { loopMacaroonPath } = getConfigFilePath();
  if (!fs.existsSync(loopMacaroonPath)) {
    return null;
  }
  const encryptedMacaroon = fs.readFileSync(loopMacaroonPath, "utf8");
  const decryptedMacaroon = aesDecrypt(encryptedMacaroon, secret);
  return Buffer.from(decryptedMacaroon, "base64");
};
const setCacheMacaroon = (secret) => {
  const macaroon = getMacaroon(secret);
  const loopMacaroon = getLoopMacaroon(secret);
  const taprootMacaroon = getTaprMacaroon(secret);

  wrapperCache.set("adminMacaroon", macaroon);
  wrapperCache.set("loopMacaroon", loopMacaroon);
  wrapperCache.set("taprootMacaroon", taprootMacaroon);
};
function filterParams(params) {
  let requestParams = {};

  for (let key in params) {
    if (params[key] !== undefined) {
      requestParams[key] = params[key];
    }
  }

  return requestParams;
}
function caculateMemoryUsage() {
  const data = process.memoryUsage();
  const ret = {
    rss: `${(data.rss / 1024 / 1024).toFixed(2)} MB`,
    heapTotal: `${(data.heapTotal / 1024 / 1024).toFixed(2)} MB`,
    heapUsed: `${(data.heapUsed / 1024 / 1024).toFixed(2)} MB`,
    external: `${(data.external / 1024 / 1024).toFixed(2)} MB`,
    arrayBuffers: `${(data.arrayBuffers / 1024 / 1024).toFixed(2)} MB`,
  };
  console.log(ret);
  return ret;
}
function satsToTaprootAssetByRate(sats, feeRate) {
  const coefficient = feeRate.coefficient;
  const scale = feeRate.scale;

  const satsToBTC = new Decimal(sats).div(100000000);

  const tprAssetAmt = satsToBTC.mul(new Decimal(coefficient).div(10 ** scale));

  return tprAssetAmt.toString();
}
module.exports = {
  convertBuffers,
  sendResponse,
  isHex,
  isBase64,
  hexToBase64,
  base64ToHex,
  convertHexObjToBase64Obj,
  sleep,
  formatJson,
  getConfigFilePath,
  getDbPath,
  getMempoolBaseUrl,
  getCacheMacaroon,
  aesEncrypt,
  aesDecrypt,
  storeEnctryptAdminMacaroon,
  storeEnctryptLoopMacaroon,
  storeEnctryptTaprMacaroon,
  getMacaroon,
  setCacheMacaroon,
  getTaprMacaroon,
  isBuffer,
  filterParams,
  encryptWrapperSK,
  decyptWrapperSK,
  caculateMemoryUsage,
  satsToTaprootAssetByRate,
};
