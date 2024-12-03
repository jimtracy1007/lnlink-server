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


const json = JSON.stringify({
  name: "JUSD",
  supply: "10000000000",
  decimal: "2",
});
const hex = Buffer.from(json, "utf8").toString("hex");
console.log(hex);
