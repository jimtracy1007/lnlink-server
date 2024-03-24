
const { nip19, getPublicKey } = require('nostr-tools')
const getPublickKeysByPrivateKey = (privateKey) => {
    const decodePublicKey = getPublicKey(privateKey);
    return {
        decodePublicKey,
        npubEncodePublicKey: nip19.npubEncode(decodePublicKey)
    };
};

/* const sk = '7e46dc9f35e4c6cacca5ebd256cd2c469df62700e5d347df37c170631f81b78a';
const uint8Array = new Uint8Array(sk.match(/.{1,2}/g).map(byte => parseInt(byte, 16)))

const nseck = nip19.nsecEncode(uint8Array);
console.log("🚀 ~ nseck:", nseck)

const { decodePublicKey, npubEncodePublicKey } = getPublickKeysByPrivateKey(sk);
console.log("🚀 ~ decodePublicKey:", decodePublicKey, npubEncodePublicKey, nip19.decode(npubEncodePublicKey).data) */

/* const subSk = generatePrivateKey();
console.log("🚀 ~ subSk:", subSk) */
/* const base64 = Buffer.from(JSON.stringify({ name: 'zs', age: 10 }, null, 2), 'base64').toString('base64')
console.log("🚀 ~ base64:", base64) */

const sk2 = '58b3fb9f641b7c8a5d970ad946f8c0c3f600c34f04146068f495c908bfd9c759'
const { decodePublicKey, npubEncodePublicKey } = getPublickKeysByPrivateKey(sk2);
console.log("🚀 ~ decodePublicKey:", decodePublicKey, npubEncodePublicKey)
