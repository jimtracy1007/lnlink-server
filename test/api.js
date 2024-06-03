const fs = require('fs');
const request = require('request');
const bitcoin = require('bitcoinjs-lib');
const axios = require('axios');

const ALICE = {
  NODE_PUBLIC_KEY: '0323afb9be35ce99864498c29138a5d6e69ae99d8a172a96a22eadd99ee09dd391',
  REST_HOST: 'https://127.0.0.1:8083',
  MACAROON: fs.readFileSync('/Users/wjl/.polar/networks/1/volumes/lnd/carol/data/chain/bitcoin/regtest/admin.macaroon').toString('hex')
}

const BOB = {
  NODE_PUBLIC_KEY: '0206f114ef1f07eb10f4dffc0445042f0a049476a3a638f8e0a2e95ffac0bb0ce7',
  REST_HOST: 'https://127.0.0.1:8084',
  MACAROON: fs.readFileSync('/Users/wjl/.polar/networks/1/volumes/lnd/dave/data/chain/bitcoin/regtest/admin.macaroon').toString('hex')
}

function callApi(lnd, api, params, callback) {
  let options = {
    url: `${lnd.REST_HOST}/${api}`,
    // Work-around for self-signed certificates.
    rejectUnauthorized: false,
    json: true,
    headers: {
      'Grpc-Metadata-macaroon': lnd.MACAROON,
    },
    form: JSON.stringify(params),
  }
  request.post(options, callback);
}

const https = require('https');

async function callApi2(lnd, path, params) {
  try {
    let fullPath = `${lnd.REST_HOST}${path}`;
    console.info(`Calling ${fullPath}`);
    const response = await axios.post(fullPath, params, {
      httpsAgent: new https.Agent({
        rejectUnauthorized: false // Work-around for self-signed certificates.
      }),
      headers: {
        'Grpc-Metadata-macaroon': lnd.MACAROON,
        'Content-Type': 'application/json'
      },
    });
    return { error: null, data: response.data };
  } catch (error) {
    console.error(`Error calling ${path}: ${error.message}`);
    return { error: error.response.data, data: null };
  }
}

module.exports = {
  callApi,
  callApi2,
  ALICE,
  BOB
}