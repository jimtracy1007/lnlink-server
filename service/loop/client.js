// @ts-nocheck
const path = require('path')
const fs = require('fs');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader')
const protoCommon = path.join(__dirname, '../../proto/swapserverrpc/common.proto')
const protoClient = path.join(__dirname, '../../proto/looprpc/client.proto')

const getClient = (clientType, { host, certFilePath, macaroonFilePath }) => {
  const loaderOptions = {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true,
  };
  process.env.GRPC_SSL_CIPHER_SUITES = 'HIGH+ECDSA';

  const tlsCert = certFilePath && fs.existsSync(certFilePath) ? fs.readFileSync(certFilePath) : '';

  if (!macaroonFilePath) {
    throw new Error('macaroonFilePath is required')
  }
  const macaroon = fs.readFileSync(macaroonFilePath).toString('hex');


  const macaroonCreds = grpc.credentials.createFromMetadataGenerator(function (args, callback) {
    let metadata = new grpc.Metadata();
    metadata.add('macaroon', macaroon);
    callback(null, metadata);
  });


  let creds = grpc.credentials.combineChannelCredentials(grpc.credentials.createSsl(tlsCert), macaroonCreds);
  //const increds = grpc.credentials.createInsecure();
  const packageDefinition = protoLoader.loadSync([protoCommon, protoClient], loaderOptions);
  const looprpc = grpc.loadPackageDefinition(packageDefinition).looprpc;

  let client = new looprpc.SwapClient('127.0.0.1:8443', creds);

  /* client.waitForReady(Date.now() + 30000, (error) => {
    if (error) {
      console.error('Error waiting for client to become ready:', error);
    } else {
      console.log('Client is ready to connect');
    }
  }); */

  return client
}
module.exports = getClient