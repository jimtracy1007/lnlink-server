// @ts-nocheck
const path = require("path");
const fs = require("fs");
const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");
const protoTaprootAssets = path.join(
  __dirname,
  "../../proto/taprootassets.proto"
);
const protoUniverse = path.join(__dirname, "../../proto/universe.proto");
const protoTapchannel = path.join(__dirname, "../../proto/tapchannel.proto");
const protoPriceOracle = path.join(__dirname, "../../proto/price_oracle.proto");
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
  clientType = CLIENT_TYPE.TAPRPC,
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
    case CLIENT_TYPE.TAPRPC:
      const lnPackageDefinition = protoLoader.loadSync(
        [protoTaprootAssets],
        loaderOptions
      );
      const taprpc = grpc.loadPackageDefinition(lnPackageDefinition).taprpc;
      client = new taprpc.TaprootAssets(host, creds);
      break;
    case CLIENT_TYPE.UNIVERSE:
      const universePackageDefinition = protoLoader.loadSync(
        protoUniverse,
        loaderOptions
      );
      const universerpc = grpc.loadPackageDefinition(
        universePackageDefinition
      ).universerpc;
      client = new universerpc.Universe(host, creds);
      break;
    case CLIENT_TYPE.TAPCHANNEL:
      const tapchannelPackageDefinition = protoLoader.loadSync(
        protoTapchannel,
        loaderOptions
      );
      const tapchannelrpc = grpc.loadPackageDefinition(
        tapchannelPackageDefinition
      ).tapchannelrpc;
      client = new tapchannelrpc.TaprootAssetChannels(host, creds);
      break;
    case CLIENT_TYPE.PRICE_ORACLE:
      const priceOrclePackageDefinition = protoLoader.loadSync(
        protoPriceOracle,
        loaderOptions
      );
      const priceoraclerpc = grpc.loadPackageDefinition(
        priceOrclePackageDefinition
      ).priceoraclerpc;
      const temCreds = grpc.credentials.combineChannelCredentials(
        grpc.credentials.createSsl(""),
        macaroonCreds
      );
      client = new priceoraclerpc.PriceOracle(
        process.env.ORACLE_SERVER_HOST,
        temCreds
      );
      break;
  }
  clientCache[cacheKey] = client;
  return client;
};

module.exports = { getClient };
