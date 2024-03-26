
const { nip19, getPublicKey, generateSecretKey, useWebSocketImplementation } = require('nostr-tools')
const crypto = require('crypto')

const { execSendMessage } = require('./utils/nostrPool.js')


/* const getPublickKeysByPrivateKey = (privateKey) => {
    const decodePublicKey = getPublicKey(privateKey);
    return {
        decodePublicKey,
        npubEncodePublicKey: nip19.npubEncode(decodePublicKey)
    };
}; */
//const sk = '2ad9c49947ad65c3d225c176ca889cef1152a5e91149dcd1bd9b2a69e6adb7fb';
/* const uint8Array = new Uint8Array(sk.match(/.{1,2}/g).map(byte => parseInt(byte, 16)))
console.log("🚀 ~ uint8Array:", uint8Array) */
/*

const nseck = nip19.nsecEncode(uint8Array);
console.log("🚀 ~ nseck:", nseck)

const { decodePublicKey, npubEncodePublicKey } = getPublickKeysByPrivateKey(sk);
console.log("🚀 ~ decodePublicKey:", decodePublicKey, npubEncodePublicKey, nip19.decode(npubEncodePublicKey).data) */

//const subSk = generateSecretKey();



/* const byteArray = new Uint8Array([
    70, 49, 247, 208, 151, 117, 2, 185,
    189, 4, 116, 175, 25, 116, 23, 233,
    219, 57, 195, 173, 96, 245, 242, 16,
    133, 32, 170, 231, 70, 180, 94, 56
]);
console.log("🚀 ~ sk:", Buffer.from(byteArray).toString('hex'))
 
console.log(nip19.nsecEncode(byteArray)) */

/* const base64 = Buffer.from(JSON.stringify({ name: 'zs', age: 10 }, null, 2), 'base64').toString('base64')
console.log("🚀 ~ base64:", base64) */

/* const sk2 = '58b3fb9f641b7c8a5d970ad946f8c0c3f600c34f04146068f495c908bfd9c759'
const { decodePublicKey, npubEncodePublicKey } = getPublickKeysByPrivateKey(sk2);
console.log("🚀 ~ decodePublicKey:", decodePublicKey, npubEncodePublicKey) */

/* const passwordMd5 = crypto.createHash('md5').update('123456').digest('hex')
console.log("🚀 ~ passwordMd5:", passwordMd5) */

/* const test = async () => {
    const setProfile = await execSendMessage({
        message: JSON.stringify({
            nickname: 'jim'
        }),
        kind: 0,
        robotPrivatekey: 'b846b675820b9df8014ccc8e19636fd646c0d6c724ff344ea0c70ea4084b9b83'
    })
    console.log('setProfile', setProfile)
}
test(); */

const test = async () => {
    const ret = await execSendMessage({
        message: JSON.stringify({
            name: 'wjl9',
            picture: 'https://image.nostr.build/b7625112f6c55f096f79eb23faa21e5c10d5e0c3dc63d9fc91f821186a7a029e.png',

        }),
        kind: 0,
        robotPrivatekey: 'c9113324edcf9ba9b1e27522e14c99df1de1191a5d6be47dfc17ee7f488c3d1b',
    })
    console.log('ret', ret)
}
test();


