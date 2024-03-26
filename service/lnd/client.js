// @ts-nocheck
const path = require('path')
const fs = require('fs');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader')
const protoLightning = path.join(__dirname, '../../proto/lightning.proto')
const { CLIENT_TYPE } = require('../../constants/index.js')

const getClient = (clientType = CLIENT_TYPE.LN, { host, macaroonFilePath, macaroonStr, certFilePath }) => {
  const loaderOptions = {
    keepCase: true,
    longs: "",
    enums: "",
    defaults: true,
    oneofs: true,
  };
  process.env.GRPC_SSL_CIPHER_SUITES = 'HIGH+ECDSA';
  const tlsCert = certFilePath ? fs.readFileSync(certFilePath) : '';
  const sslCreds = grpc.credentials.createSsl(tlsCert, null, null, {
    checkServerIdentity: (ret) => {
      console.log('ret', ret)
    }
  });
  if (!macaroonFilePath && !macaroonStr) {
    throw new Error('macaroonFilePath or macaroonStr is required')
  }
  const macaroon = macaroonStr ? macaroonStr : fs.readFileSync(macaroonFilePath).toString('hex');
  const macaroonCreds = grpc.credentials.createFromMetadataGenerator(function (args, callback) {
    let metadata = new grpc.Metadata();
    metadata.add('macaroon', macaroon);
    callback(null, metadata);
  });
  let creds = grpc.credentials.combineChannelCredentials(sslCreds, macaroonCreds);
  let packageDefinition = null
  let client = null;
  switch (clientType) {
    case CLIENT_TYPE.LN:
      packageDefinition = protoLoader.loadSync(protoLightning, loaderOptions);
      const rpc = grpc.loadPackageDefinition(packageDefinition).lnrpc;
      client = new rpc.Lightning(host, creds);
      break;
  }
  return client
}
module.exports = { getClient }