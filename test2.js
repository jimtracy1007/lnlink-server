/* const Decimal = require("decimal.js")
// const axios = require("axios");
const { fetch } = require("fetch-h2")
const { nip19, getPublicKey, generatePrivateKey } = require("nostr-tools")

const sk = generatePrivateKey()
const nsk = nip19.nsecEncode(sk)
console.log("🚀 ~ nsk:", nsk, sk, nip19.decode(nsk))
const pubkey = nip19.npubEncode(getPublicKey(sk))
console.log(pubkey) */

const path = require("node:path")

console.log("🚀 ~ path:", path)
