const fs = require("node:fs")
const Client = require("bitcoin-core")

const client = new Client({
  network: "regtest",
  username: "lnfi_user",
  password: "lnfi_pass12GA",
  host: "54.92.19.81",
  port: 18443,
})

async function sendBTC(address, amount) {
  try {
    return await client.sendToAddress(address, amount)
  }
  catch (error) {
    console.error("Error sending BTC:", error)
    throw error
  }
}

async function increaseFee(txid) {
  try {
    return await client.command("bumpfee", txid)
  }
  catch (error) {
    console.error("Error increasing fee:", error)
    throw error
  }
}

function getCert() {
  const macaroon = fs.readFileSync("./docker/volumes/wjl/lnd/data/chain/bitcoin/regtest/admin.macaroon").toString("hex")
  console.log("🚀 ~ getCert ~ macaroon:", macaroon)
  // const cert = fs.readFileSync("./docker/volumes/luke/lnd/tls.cert").toString("base64")
  // console.log("🚀 ~ getCert ~ cert:", cert)
}

module.exports = {
  sendBTC,
  increaseFee,
  getCert,
};

(async () => {
  try {
    // const txid = await sendBTC(
    //   "bcrt1pgvf7jquycxme87q63lrxlrqc3h9f0d9jne92v9m9qw02umllsmvssqfl0q",
    //   0.3,
    // )
    // console.log("Transaction ID:", txid)
    // const getblock = await client.getBlockchainInfo();
    // console.log("🚀 ~ getblock:", getblock);
    getCert()
  }
  catch (error) {
    console.error("Failed to send BTC:", error)
  }
})()

/* const { fetch } = require("fetch-h2");
const Decimal = require("decimal.js");
const { nip19, getPublicKey, generatePrivateKey } = require("nostr-tools");

const sk = generatePrivateKey();
const nsk = nip19.nsecEncode(sk);
console.log("🚀 ~ nsk:", nsk, sk, nip19.decode(nsk))
const pubkey = nip19.npubEncode(getPublicKey(sk));
console.log(pubkey); */
