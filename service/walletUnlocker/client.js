// @ts-nocheck
const path = require('path')
const fs = require('fs');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader')

const protoLightning = path.join(__dirname, '../../proto/lightning.proto')
const protoWallet = path.join(__dirname, '../../proto/walletunlocker.proto')
const protoState = path.join(__dirname, '../../proto/stateservice.proto')
const { CLIENT_TYPE } = require('../../constants/index.js')

const loaderOptions = {
  keepCase: true,
  longs: "",
  enums: "",
  defaults: true,
  oneofs: true,
};
process.env.GRPC_SSL_CIPHER_SUITES = 'HIGH+ECDSA';
const clientCache = {};
const getClient = (clientType, { host, certFilePath }) => {
  console.log("🚀 ~ getClient ~ host:", host)
  const cacheKey = `${clientType}:${host}`;
  if (clientCache[cacheKey]) {
    return clientCache[cacheKey];
  }
  const tlsCert = certFilePath && fs.existsSync(certFilePath) ? fs.readFileSync(certFilePath) : '';
  const sslCreds = grpc.credentials.createSsl(tlsCert);
  const packageDefinition = protoLoader.loadSync([protoLightning, protoWallet, protoState], loaderOptions);
  const lnrpc = grpc.loadPackageDefinition(packageDefinition).lnrpc;
  let client;
  if (clientType === CLIENT_TYPE.WALLET_UNLOCKER) {
    client = new lnrpc.WalletUnlocker(host, sslCreds);
  } else if (clientType === CLIENT_TYPE.STATE) {
    client = new lnrpc.State(host, sslCreds);
  }
  clientCache[cacheKey] = client;
  return client
}
module.exports = getClient