const crypto = require('crypto');
const { getPublicKey } = require("nostr-tools")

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
function getFlashAccountRegiter() {
    const sk = stringToFixedBytes(process.env.REACT_APP_FLASH_ACCOUNT_LINK + '/').toString('hex')
    const pk = getPublicKey(sk)
    return {
        sk, pk
    }
}
module.exports = {
    stringToFixedBytes,
    getFlashAccountRegiter
}