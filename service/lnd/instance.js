
const LND = require('./index.js');
const path = require('path')
const fs = require('fs');
const host = process.env.GRPC_HOST
const certFilePath = process.env.CERT_FILE_PATH
const macaroonPath = process.env.MACAROON_FILE_PATH || path.join(__dirname, '../../files/admin.macaroon')
const getlndInstance = function () {
    const macaroonStr = fs.readFileSync(macaroonPath).toString('hex');
    const lndInstance = new LND({
        host: host,
        certFilePath: certFilePath,
        macaroonStr: macaroonStr,
    })
    return lndInstance
}
module.exports = getlndInstance