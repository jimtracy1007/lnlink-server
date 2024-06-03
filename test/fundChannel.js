const api = require('./api');
const bitcoin = require('bitcoinjs-lib')
const { ECPairFactory } = require('ecpair');
const ecc = require('tiny-secp256k1');
const ECPair = ECPairFactory(ecc);
const crypto = require('crypto');

// 1. 生成充值地址
// 2. 监听充值地址，获取充值交易
// 3. 生成channel fundshim
// 4. 开通channel
async function deriveFundingKey(chanSize) {

  let path = "/v2/wallet/key";
  let requestBody = {
    key_family: 999,
    key_index: 101
  };
  let aliceResponse = await api.callApi2(api.ALICE, path, requestBody);
  if (aliceResponse.error) {
    console.error(`Error: ${aliceResponse.error.error}`);
    return;
  }
  let bobResponse = await api.callApi2(api.BOB, path, requestBody);
  if (bobResponse.error) {
    console.error(`Error: ${bobResponse.error.error}`);
    return;
  }
  let aliceFundKey = aliceResponse.data;
  aliceFundKey.hex_key_bytes = base64ToHex(aliceFundKey.raw_key_bytes);
  let bobFundKey = bobResponse.data;
  bobFundKey.hex_key_bytes = base64ToHex(bobFundKey.raw_key_bytes)
  return { aliceFundKey, bobFundKey };
}

async function deriveFundingShim(chanSize) {

  let path = "/v2/wallet/key";
  let requestBody = {
    key_family: 888,
    key_index: 100
  };
  let aliceResponse = await api.callApi2(api.ALICE, path, requestBody);
  if (aliceResponse.error) {
    console.error(`Error: ${aliceResponse.error.error}`);
    return;
  }
  let bobResponse = await api.callApi2(api.BOB, path, requestBody);
  if (bobResponse.error) {
    console.error(`Error: ${bobResponse.error.error}`);
    return;
  }
  let aliceFundKey = aliceResponse.data;
  aliceFundKey.hex_key_bytes = base64ToHex(aliceFundKey.raw_key_bytes);
  let bobFundKey = bobResponse.data;
  bobFundKey.hex_key_bytes = base64ToHex(bobFundKey.raw_key_bytes)
  // generate channel fund address
  let fundAddress = geneP2WSH(aliceFundKey.hex_key_bytes, bobFundKey.hex_key_bytes, bitcoin.networks.regtest);
  console.info(`fundAddress: ${fundAddress.address}`);
  // Listen fundAddress and get funding tx
  // Check and get txid and index

  await openChannel({ txid: "d8ea1fcc26890bfc02ab29dac78d89d6a5a2b90510a6717b2778b1998fa19a4e", index: 0 }, chanSize, aliceFundKey, bobFundKey);

}

async function buildFundingShim(tx, chanSize, aliceFundKey, bobFundKey) {
  // Random32Bytes
  let pendingChanID = Buffer.from(crypto.randomBytes(32)).toString('hex');
  let thawHeight = 100;
  let musig2 = false;

  let chanPoint = {
    output_index: tx.index,
    funding_txid_str: tx.txid,
  }

  let chanPointShim = {
    amt: chanSize,
    chan_point: chanPoint,
    local_key: {
      raw_key_bytes: aliceFundKey.raw_key_bytes,
      key_loc: {
        key_family: aliceFundKey.key_loc.key_family,
        key_index: aliceFundKey.key_loc.key_index,
      },
    },
    remote_key: bobFundKey.raw_key_bytes,
    pending_chan_id: pendingChanID,
    thaw_height: thawHeight,
    musig2: musig2,
  }
  let fundingShim = {
    chan_point_shim: chanPointShim,
  }
  // FundingStateStep
  // 
  return fundingShim;
}

async function openChannel(fundingShim, chanSize, target) {
  path = "/v1/channels";
  requestBody = {
    node_pubkey: hexToBase64(target),
    funding_shim: fundingShim,
    local_funding_amount: chanSize,
    target_conf: 1,
    min_confs: 1,
    base_fee: 0,
    use_base_fee: true
  };
  let openResult = await api.callApi2(api.ALICE, path, requestBody);
  if (openResult.error) {
    console.error(`Error: ${openResult.error.message}`);
    return;
  }
  console.info(`Step Result: ${JSON.stringify(openResult)}`);
}

function geneP2WSH(key1, key2, network) {
  let pubkey1 = ECPair.fromPublicKey(Buffer.from(key1, 'hex'), { network });
  let pubkey2 = ECPair.fromPublicKey(Buffer.from(key2, 'hex'), { network });
  // order pubkey1 and pubkey2
  if (pubkey1.publicKey.toString('hex') > pubkey2.publicKey.toString('hex')) {
    let temp = pubkey1;
    pubkey1 = pubkey2;
    pubkey2 = temp;
  }
  let p2ms = bitcoin.payments.p2ms({ m: 2, pubkeys: [pubkey1.publicKey, pubkey2.publicKey], network })
  const p2wsh = bitcoin.payments.p2wsh({ redeem: p2ms, network })
  console.info(`p2wsh address: ${p2wsh.address}`);
  return p2wsh;
}

function hexToBase64(hex) {
  const a = new Uint8Array(hex.match(/.{1,2}/g).map(v => parseInt(v, 16)))
  const base64 = btoa(String.fromCharCode.apply(null, a))
  return base64
}

function base64ToHex(base64) {
  const a = new Uint8Array(atob(base64).split("").map(function (c) { return c.charCodeAt(0); }));

  // hex 
  const hex = Array.from(a).map(v => v.toString(16).padStart(2, "0")).join('')
  return hex;
}

test();
async function test() {
  let chanSize = 20000;
  let { aliceFundKey, bobFundKey } = await deriveFundingKey(chanSize);
  // Channel fund address
  let fundAddress = geneP2WSH(aliceFundKey.hex_key_bytes, bobFundKey.hex_key_bytes, bitcoin.networks.regtest);
  console.info(`fundAddress: ${fundAddress.address}`);
  // Pending Pay Channel
  // Wait For Tx and get txid and index
  let tx = {
    txid: "fc221773bc4e9a437c0916e200ac2cb39a71503bb7fa6b67e4f840ee6fa7f51c",
    index: 0
  }
  let fundShim = await buildFundingShim(tx, chanSize, aliceFundKey, bobFundKey);

  await openChannel(fundShim, chanSize, api.BOB.NODE_PUBLIC_KEY);

  // TODO fundAddress的HTLC机制.
  // FundingStateStep ===> 

}