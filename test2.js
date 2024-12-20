// const axios = require("axios");
const { fetch } = require("fetch-h2");
const Decimal = require("decimal.js");

// const request = axios.create({
//   baseURL: "https://oracle.ln.exchange",
//   headers: {
//     "Content-Type": "application/json;charset=utf-8",
//   },
//   httpAgent: new http2.Agent({
//     keepAlive: true,
//   }),
//   timeout: 30000,
// });
// const satsToUSDT = async (sats) => {
//   const response = await fetch(
//     "https://oracle.ln.exchange/napi/price/getOne?transaction_type=1&subjectAssetId=5eb2c5cfb6cdef169a4097d67f9abac5196a3342f702de0fd17713760af9473a&paymentAssetId=0000000000000000000000000000000000000000000000000000000000000000"
//   );

//   const ret = await response.json();

//   const BTC_TO_USDT_RATE = ret?.success?.rateTick?.rate;

//   const satToUSDTValue = BigInt(sats * 1000) / BigInt(BTC_TO_USDT_RATE);

//   return satToUSDTValue.toString();
// };
// (async () => {
//   const ret = await satsToUSDT(1000);

//   console.log("ret2", ret);
// })();


// const json = JSON.stringify({
//   name: "JUSD",
//   supply: "10000000000",
//   decimal: "2",
// });
// const hex = Buffer.from(json, "utf8").toString("hex");
// console.log(hex);


const universeRoots = {
  'issuance-0066fcf3687e9acc4a275a433f93d994d272175aef4db8ac165cb77acb1004f3': {
    amounts_by_asset_id: {
      '0066fcf3687e9acc4a275a433f93d994d272175aef4db8ac165cb77acb1004f3': '10000000000'
    },
    id: {
      proof_type: 'PROOF_TYPE_ISSUANCE',
      asset_id: '0066fcf3687e9acc4a275a433f93d994d272175aef4db8ac165cb77acb1004f3',
      id: 'asset_id'
    },
    mssmt_root: {
      root_hash: 'a51de73703b22e978b9a9b84e5937ff59af9fb74ba39b329786582459b473f76',
      root_sum: '10000000000'
    },
    asset_name: 'JUSD'
  },
  'issuance-394eb8fc450290a65e68babbeaf8ca1d49a1ac634e0978b28149dae8c01ff715': {
    amounts_by_asset_id: {
      '394eb8fc450290a65e68babbeaf8ca1d49a1ac634e0978b28149dae8c01ff715': '84000000'
    },
    id: {
      proof_type: 'PROOF_TYPE_ISSUANCE',
      asset_id: '394eb8fc450290a65e68babbeaf8ca1d49a1ac634e0978b28149dae8c01ff715',
      id: 'asset_id'
    },
    mssmt_root: {
      root_hash: '1b1867a32c81b52dfab97f64763cadf79c42f19b53cd6d98bc02c94677a21b82',
      root_sum: '84000000'
    },
    asset_name: 'TREAT'
  },
  'issuance-3f506ef381b3aabb29aff50497883d8b1220a79d3af7ee6e376f695b8046983b': {
    amounts_by_asset_id: {
      '3f506ef381b3aabb29aff50497883d8b1220a79d3af7ee6e376f695b8046983b': '10000000000'
    },
    id: {
      proof_type: 'PROOF_TYPE_ISSUANCE',
      asset_id: '3f506ef381b3aabb29aff50497883d8b1220a79d3af7ee6e376f695b8046983b',
      id: 'asset_id'
    },
    mssmt_root: {
      root_hash: 'bef96235e9c4949a47ce274dc8676669ed52873670c575f016105fc8b83f2fb5',
      root_sum: '10000000000'
    },
    asset_name: 'JUSD'
  },
  'issuance-5bd129d549bd68cad64f2c2db141732a523e4546a49662c390e8c14294aa7e84': {
    amounts_by_asset_id: {
      '5bd129d549bd68cad64f2c2db141732a523e4546a49662c390e8c14294aa7e84': '100000000000'
    },
    id: {
      proof_type: 'PROOF_TYPE_ISSUANCE',
      asset_id: '5bd129d549bd68cad64f2c2db141732a523e4546a49662c390e8c14294aa7e84',
      id: 'asset_id'
    },
    mssmt_root: {
      root_hash: '72d2badd29e5685f654c13404a37655faace291808bbf722cbb0d4e5c43f9508',
      root_sum: '100000000000'
    },
    asset_name: 'USDT'
  },
  'issuance-23b5c71c64a4d58735d43cdd8272939c367f3104e6d37782af347d99d7b99fb1': {
    amounts_by_asset_id: {
      '23b5c71c64a4d58735d43cdd8272939c367f3104e6d37782af347d99d7b99fb1': '1000000000000'
    },
    id: {
      proof_type: 'PROOF_TYPE_ISSUANCE',
      asset_id: '23b5c71c64a4d58735d43cdd8272939c367f3104e6d37782af347d99d7b99fb1',
      id: 'asset_id'
    },
    mssmt_root: {
      root_hash: '13e781414c997c57da122011be697de5b36b17bd93e9218e6e41eef2f25adc39',
      root_sum: '1000000000000'
    },
    asset_name: 'USDS'
  }
}

const assetsList = Object.entries(universeRoots).map(
  ([key, value], index) => {
    const assetId = value.id?.asset_id;
    // const decimal = await getAssetDecimal(assetId);
    return {
      id: value.id?.asset_id,
      asset_name: value?.asset_name,
      // amount: value?.mssmt_root?.root_sum,
      //decimal: decimal,
      //balance: balances?.[assetId]?.balance || 0,
    };
  }
);
console.log('assetsList', assetsList)
