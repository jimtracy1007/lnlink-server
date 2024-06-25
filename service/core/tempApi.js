const fs = require('fs');
const axios = require('axios');
const https = require('https');
const getBob = () => {
    const BOB = {
        NODE_PUBLIC_KEY: '0206f114ef1f07eb10f4dffc0445042f0a049476a3a638f8e0a2e95ffac0bb0ce7',
        REST_HOST: 'https://127.0.0.1:8084',
        MACAROON: fs.readFileSync('/Users/wjl/.polar/networks/1/volumes/lnd/dave/data/chain/bitcoin/regtest/admin.macaroon').toString('hex')
    }
    return BOB;
}
const getAlice = () => {
    const BOB = {
        NODE_PUBLIC_KEY: '02c1fb15e9cf2d488b1504374e6cfbb82460e2ea51ba85e4fe6fefaf1462ee0204',
        REST_HOST: 'https://127.0.0.1:8085',
        MACAROON: fs.readFileSync('/Users/wjl/.polar/networks/1/volumes/lnd/erin/data/chain/bitcoin/regtest/admin.macaroon').toString('hex')
    }
    return BOB;
}

async function callApi(params) {
    const BOB = getBob();
    try {
        let fullPath = `https://127.0.0.1:8084/v2/wallet/key`;
        const response = await axios.post(fullPath, params, {
            httpsAgent: new https.Agent({
                rejectUnauthorized: false
            }),
            headers: {
                'Grpc-Metadata-macaroon': BOB.MACAROON,
                'Content-Type': 'application/json'
            },
        });
        return { error: null, data: response.data };
    } catch (error) {
        return { error: error.response.data, data: null };
    }
}
async function callFundingStep(params) {
    const BOB = getAlice();
    try {
        let fullPath = `https://127.0.0.1:8085/v1/funding/step`;
        const response = await axios.post(fullPath, params, {
            httpsAgent: new https.Agent({
                rejectUnauthorized: false
            }),
            headers: {
                'Grpc-Metadata-macaroon': BOB.MACAROON,
                'Content-Type': 'application/json'
            },
        });
        return { error: null, data: response.data };
    } catch (error) {
        return { error: error.response.data, data: null };
    }
}
module.exports = {
    callApi,
    callFundingStep
}