const SwapClient = require("./index");
const host = process.env.GRPC_HOST;
const { getCacheMacaroon, getConfigFilePath } = require("../../utils/index.js");

const getSwapClientInstance = function () {
  const { certFilePath } = getConfigFilePath();
  const { isMacaroonDecrypted, loopMacaroon } = getCacheMacaroon();
  const macaroonStr = isMacaroonDecrypted ? loopMacaroon.toString("hex") : "";
  if (!macaroonStr) {
    throw new Error("Loop is not available");
  }
  const swapClientInstance = new SwapClient({
    host: host,
    certFilePath: certFilePath,
    macaroonStr: macaroonStr,
  });
  return swapClientInstance;
};
module.exports = getSwapClientInstance;
