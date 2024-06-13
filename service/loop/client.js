// @ts-nocheck
const path = require('path')
const fs = require('fs');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader')
const protoCommon = path.join(__dirname, '../../proto/swapserverrpc/common.proto')
const protoClient = path.join(__dirname, '../../proto/looprpc/client.proto')

const getClient = (clientType, { host, certFilePath, macaroonFilePath, macaroonStr }) => {
  console.log("🚀 ~ getClient ~ macaroonFilePath:", host, certFilePath, macaroonFilePath)
  const loaderOptions = {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true,
  };
  process.env.GRPC_SSL_CIPHER_SUITES = 'HIGH+ECDSA';

  const tlsCert = certFilePath && fs.existsSync(certFilePath) ? fs.readFileSync(certFilePath) : '';
  const sslCreds = grpc.credentials.createSsl(tlsCert);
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

  const packageDefinition = protoLoader.loadSync([protoCommon, protoClient], loaderOptions);
  const looprpc = grpc.loadPackageDefinition(packageDefinition).looprpc;

  let client = new looprpc.SwapClient(host, creds);

  return client
}
module.exports = getClient