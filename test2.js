// const axios = require("axios");
const { fetch } = require("fetch-h2");
const Decimal = require("decimal.js");
const { nip19, getPublicKey, generatePrivateKey } = require("nostr-tools");

const sk = generatePrivateKey();
const nsk = nip19.nsecEncode(sk);
console.log("🚀 ~ nsk:", nsk, sk, nip19.decode(nsk))
const pubkey = nip19.npubEncode(getPublicKey(sk));
console.log(pubkey);

