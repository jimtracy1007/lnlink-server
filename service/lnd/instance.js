const LND = require('./index.js');
const { getConfigFilePath, isInit } = require('../../utils/index.js');
const host = process.env.GRPC_HOST;
const { certFilePath } = getConfigFilePath();

class LndInstance {
    static lndInstance = null;

    static getLndInstance() {
        const { isMacaroonDecrypted, adminMacaroon } = isInit();

        const macaroonStr = isMacaroonDecrypted ? adminMacaroon.toString('hex') : '';
        if (!macaroonStr) {
            throw new Error('LndInstance Error ->macaroonStr is required.')
        }
        console.log(`macaroonStr:${macaroonStr?.substring(0, 5)}+...`)
        if (!LndInstance.lndInstance && macaroonStr) {
            console.log(`start new LND instance... ${host} ${certFilePath}`)
            LndInstance.lndInstance = new LND({
                host: host,
                certFilePath: certFilePath,
                macaroonStr: macaroonStr,
            });
        }

        return LndInstance.lndInstance;
    }

    static getLightningService() {
        return LndInstance.getLndInstance().getLightningService();
    }

    static getWalletKitService() {
        return LndInstance.getLndInstance().getWalletKitService();
    }
}

module.exports = LndInstance;