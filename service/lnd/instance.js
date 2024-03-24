const LND = require('./index.js');
const path = require('path')
const macaroonFilePath = path.join(__dirname, '../../files/admin.macaroon');
const lnd = new LND({
    host: process.env.GRPC_HOST,
    macaroonFilePath: macaroonFilePath,
    //certFilePath: certFilePath
})
module.exports = lnd