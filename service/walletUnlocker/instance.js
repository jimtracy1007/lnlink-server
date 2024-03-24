const WalletUnlocker = require('./index.js');
// TODO when the env is prod, the macaroonFilePath and certFilePath should be loaded from files
/* process.env.GRPC_HOST=alice-lnd:10009
MACARNOON_PATH =/lnd/alice/data/chain/bitcoin/testnet/admin.macaroon */
const walletUnlocker = new WalletUnlocker({
    host: process.env.GRPC_HOST,
    // macaroonFilePath: process.env.ENV === 'dev' ? process.env.MACARNOON_PATH : '',
    certFilePath: process.env.CERT_FILE_PATH
})
module.exports = walletUnlocker