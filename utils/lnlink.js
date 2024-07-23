const crypto = require('crypto');


function stringToFixedBytes(str, length) {
    const hash = crypto.createHash('sha256');
    hash.update(str);
    const hashBytes = hash.digest();
    if (length < hashBytes.length) {
        return hashBytes.slice(0, length);
    } else if (length > hashBytes.length) {
        const padding = Buffer.alloc(length - hashBytes.length);
        return Buffer.concat([hashBytes, padding]);
    }
    return hashBytes;
}
module.exports = {
    stringToFixedBytes
}