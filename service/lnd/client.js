// @ts-nocheck
const path = require("path");
const fs = require("fs");
const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");
const protoLightning = path.join(__dirname, "../../proto/lightning.proto");
const walletkitProto = path.join(__dirname, "../../proto/walletkit.proto");
const signerProto = path.join(__dirname, "../../proto/signrpc/signer.proto");
const chainkitProto = path.join(__dirname, "../../proto/chainkit.proto");
const protoClient = path.join(__dirname, "../../proto/looprpc/client.proto");
const litStatusProto = path.join(__dirname, "../../proto/lit-status.proto");
const { CLIENT_TYPE } = require("../../constants/index.js");
const loaderOptions = {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
};
process.env.GRPC_SSL_CIPHER_SUITES = "HIGH+ECDSA";
const clientCache = {};

const getClient = (
  clientType = CLIENT_TYPE.LN,
  { host, macaroonFilePath, macaroonStr, certFilePath }
) => {
  const cacheKey = `${clientType}:${host}`;
  if (clientCache[cacheKey]) {
    return clientCache[cacheKey];
  }
  const tlsCert =
    certFilePath && fs.existsSync(certFilePath)
      ? fs.readFileSync(certFilePath)
      : "";
  const sslCreds = grpc.credentials.createSsl(tlsCert);
  if (!macaroonFilePath && !macaroonStr) {
    throw new Error("macaroonFilePath or macaroonStr is required");
  }
  const macaroon = macaroonStr
    ? macaroonStr
    : fs.readFileSync(macaroonFilePath).toString("hex");

  const macaroonCreds = grpc.credentials.createFromMetadataGenerator(function (
    args,
    callback
  ) {
    let metadata = new grpc.Metadata();
    metadata.add("macaroon", macaroon);
    callback(null, metadata);
  });
  let creds = grpc.credentials.combineChannelCredentials(
    sslCreds,
    macaroonCreds
  );

  let client;
  switch (clientType) {
    case CLIENT_TYPE.LN:
      const lnPackageDefinition = protoLoader.loadSync(
        [protoLightning, protoClient],
        loaderOptions
      );
      const lnrpc = grpc.loadPackageDefinition(lnPackageDefinition).lnrpc;
      client = new lnrpc.Lightning(host, creds);
      break;
    case CLIENT_TYPE.WALLET_KIT:
      const walletKitPackageDefinition = protoLoader.loadSync(
        [protoLightning, walletkitProto, signerProto],
        loaderOptions
      );
      const walletrpc = grpc.loadPackageDefinition(
        walletKitPackageDefinition
      ).walletrpc;
      client = new walletrpc.WalletKit(host, creds);
      break;
    case CLIENT_TYPE.SINGER:
      const signerPackageDefinition = protoLoader.loadSync(
        [protoLightning, signerProto],
        loaderOptions
      );
      const signrpc = grpc.loadPackageDefinition(
        signerPackageDefinition
      ).signrpc;
      client = new signrpc.Signer(host, creds);
      break;
    case CLIENT_TYPE.CHANIN_KIT:
      const chaninKitPackageDefinition = protoLoader.loadSync(
        [protoLightning, chainkitProto],
        loaderOptions
      );
      const chainrpc = grpc.loadPackageDefinition(
        chaninKitPackageDefinition
      ).chainrpc;
      client = new chainrpc.ChainKit(host, creds);
      break;
    case CLIENT_TYPE.LIT_STATUS:
      const litStatusPackageDefinition = protoLoader.loadSync(
        [litStatusProto],
        loaderOptions
      );
      const litrpc = grpc.loadPackageDefinition(
        litStatusPackageDefinition
      ).litrpc;
      client = new litrpc.Status(host, creds);
      break;
    default:
      throw new Error("clientType is required");
  }
  clientCache[cacheKey] = client;
  return client;
};
module.exports = { getClient };
