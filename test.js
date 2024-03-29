const {
    nip19,
    getPublicKey,
    generateSecretKey,
    useWebSocketImplementation,
} = require("nostr-tools");
const crypto = require("crypto");

const { execSendMessage } = require("./utils/nostrPool.js");
const { convertBuffers } = require("./utils/index.js");
const fs = require("fs");
const path = require("path");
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
    /*  const ret = await execSendMessage({
           message: JSON.stringify({
               name: 'wjl9',
               picture: 'https://image.nostr.build/b7625112f6c55f096f79eb23faa21e5c10d5e0c3dc63d9fc91f821186a7a029e.png',
   
           }),
           kind: 0,
           robotPrivatekey: 'c9113324edcf9ba9b1e27522e14c99df1de1191a5d6be47dfc17ee7f488c3d1b',
       })
       console.log('ret', ret) */

    /*  const res = { "admin_macaroon": { "type": "Buffer", "data": [2, 1, 3, 108, 110, 100, 2, 248, 1, 3, 10, 16, 209, 85, 10, 117, 110, 156, 88, 194, 17, 11, 173, 160, 126, 202, 187, 78, 18, 1, 48, 26, 22, 10, 7, 97, 100, 100, 114, 101, 115, 115, 18, 4, 114, 101, 97, 100, 18, 5, 119, 114, 105, 116, 101, 26, 19, 10, 4, 105, 110, 102, 111, 18, 4, 114, 101, 97, 100, 18, 5, 119, 114, 105, 116, 101, 26, 23, 10, 8, 105, 110, 118, 111, 105, 99, 101, 115, 18, 4, 114, 101, 97, 100, 18, 5, 119, 114, 105, 116, 101, 26, 33, 10, 8, 109, 97, 99, 97, 114, 111, 111, 110, 18, 8, 103, 101, 110, 101, 114, 97, 116, 101, 18, 4, 114, 101, 97, 100, 18, 5, 119, 114, 105, 116, 101, 26, 22, 10, 7, 109, 101, 115, 115, 97, 103, 101, 18, 4, 114, 101, 97, 100, 18, 5, 119, 114, 105, 116, 101, 26, 23, 10, 8, 111, 102, 102, 99, 104, 97, 105, 110, 18, 4, 114, 101, 97, 100, 18, 5, 119, 114, 105, 116, 101, 26, 22, 10, 7, 111, 110, 99, 104, 97, 105, 110, 18, 4, 114, 101, 97, 100, 18, 5, 119, 114, 105, 116, 101, 26, 20, 10, 5, 112, 101, 101, 114, 115, 18, 4, 114, 101, 97, 100, 18, 5, 119, 114, 105, 116, 101, 26, 24, 10, 6, 115, 105, 103, 110, 101, 114, 18, 8, 103, 101, 110, 101, 114, 97, 116, 101, 18, 4, 114, 101, 97, 100, 0, 0, 6, 32, 62, 106, 56, 187, 82, 251, 43, 172, 204, 15, 67, 16, 82, 253, 154, 244, 225, 93, 211, 145, 66, 130, 47, 102, 68, 155, 184, 116, 106, 66, 242, 217] } }
       const mapRes = convertBuffers(res)
       const macaroonPath = path.join(__dirname, './files/admin.macaroon');
       const retRead = fs.readFileSync(macaroonPath).toString('hex')
       console.log("🚀 ~ test ~ retRead:", retRead)
       console.log("🚀 ~ test ~ mapRes:", mapRes) */

    /*  const obj = {
         route_hints: [],
         features: {
             9: { name: "tlv-onion", is_required: false, is_known: true },
             14: { name: "payment-addr", is_required: true, is_known: true },
             17: { name: "multi-path-payments", is_required: false, is_known: true },
         },
         destination:
             "038ed8092720ff65c2fb5330b40fdefb03d91deb7647c3a11ec5f0db30718d60e7",
         payment_hash:
             "2a25c3cd86981759d3fc20086ee91b94123cb6cf5e6a74f0490ff6f3cda4635c",
         num_satoshis: { low: 1000, high: 0, unsigned: false },
         timestamp: { low: 1711615364, high: 0, unsigned: false },
         expiry: { low: 3600, high: 0, unsigned: false },
         description:
             "npub1sw0z0x0gpc0k0rx6kzke74gedlv0k7j8k64w84ty5xte6l3d5sksspc6pf_npub196ms9l8z22at9s4dgqwvhtm5umh5a0lrpavyv2yv5mcjhvvxy5xs4qlpcs",
         description_hash: "",
         fallback_addr: "",
         cltv_expiry: { low: 80, high: 0, unsigned: false },
         payment_addr: {
             type: "Buffer",
             data: [
                 164, 10, 155, 18, 33, 22, 221, 220, 13, 140, 61, 21, 35, 28, 189, 116,
                 106, 120, 78, 69, 187, 139, 28, 170, 188, 198, 204, 187, 172, 246, 238,
                 158,
             ],
         },
         num_msat: { low: 1000000, high: 0, unsigned: false },
     };
     const ret = convertBuffers(obj);
     console.log("🚀 ~ test ~ ret:", ret); */
};
test();
