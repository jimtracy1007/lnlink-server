const Long = require("long");
function isHex(str) {
  return /^[0-9A-Fa-f]+$/g.test(str);
}
function isNumeric(n) {
  return !Number.isNaN(Number(n))
}
function isBase64(str) {
  try {
    return Buffer.from(str, 'base64').toString('base64') === str;
  } catch (err) {
    return false;
  }
}
function hexToBase64(hexStr) {
  return Buffer.from(hexStr, 'hex').toString('base64');
}
function base64ToHex(base64Str) {
  return Buffer.from(base64Str, 'base64').toString('hex');
}
function convertBuffers(obj) {
  if (Array.isArray(obj)) {
    return obj.map(convertBuffers);
  }
  else if (typeof obj === 'object' && obj) {
    if (Buffer.isBuffer(obj)) {
      const buffer = Buffer.from(obj);
      return buffer.toString('hex');
    }
    if (obj.low !== undefined) {
      return new Long(obj.low, obj.high).toString();
    }
    else {
      const result = {};
      Object.keys(obj).forEach(key => {
        result[key] = convertBuffers(obj[key]);
      });
      return result;
    }
  }
  else {
    return obj;
  }
}
function convertHexObjToBase64Obj(obj) {
  if (Array.isArray(obj)) {
    return obj.map(convertHexObjToBase64Obj);
  } else if (!!obj) {
    if (typeof obj === 'string') {
      if (isNumeric(obj)) {
        return Number(obj)
      }
      if (isHex(obj)) {
        const buffer = Buffer.from(obj, 'hex');
        return buffer.toString('base64');
      }
      if (isBase64(obj)) {
        return obj
      }
      return obj;
    }
    if (typeof obj === 'object') {
      const result = {};
      Object.keys(obj).forEach(key => {
        result[key] = convertHexObjToBase64Obj(obj[key]);
      });
      return result;
    }
    return obj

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
  let formatted = '';
  let indent = 0;
  let inString = false;
  for (let i = 0; i < json.length; i++) {
    const char = json[i];
    if (inString && char === inString && json[i - 1] !== '\\') {
      inString = false;
    } else if (!inString && (char === '"' || char === "'")) {
      inString = char;
    } else if (!inString && (char === ' ' || char === '\t')) {
      continue;
    }
    if (!inString && char === '{') {
      indent++;
      formatted += char + '\n' + '\t'.repeat(indent);
    } else if (!inString && char === '}') {
      indent--;
      formatted += '\n' + '\t'.repeat(indent) + char;
    } else if (!inString && char === ',') {
      formatted += char + '\n' + '\t'.repeat(indent);
    } else {
      formatted += char;
    }
  }
  return formatted;
};
module.exports = {
  convertBuffers,
  sendResponse,
  isHex,
  isBase64,
  hexToBase64,
  base64ToHex,
  convertHexObjToBase64Obj,
  sleep,
  formatJson
}