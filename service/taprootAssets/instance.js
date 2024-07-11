const TaprootAsset = require('./index.js');
const { getConfigFilePath, isInit } = require('../../utils/index.js');
const host = process.env.GRPC_HOST;
const { certFilePath } = getConfigFilePath();

class TaprootAssetsInstance {
    static instance = null;
    static getInstance() {
        const { taprootMacaroon } = isInit();
        const macaroonStr = taprootMacaroon?.toString('hex');
        if (!macaroonStr) {
            throw new Error('TaprootAssetsInstance Error ->macaroonStr is required.')
        }
        if (!TaprootAssetsInstance.instance) {
            TaprootAssetsInstance.instance = new TaprootAsset({
                host: host,
                certFilePath: certFilePath,
                macaroonStr: macaroonStr,
            });
        }
        return TaprootAssetsInstance.instance;
    }

    static getTaprootAssetService() {
        const tapRootAssetService = TaprootAssetsInstance.getInstance().getTaprootAssetService();

        if (!tapRootAssetService) {
            throw new Error('Taproot Asset Service not available');
        }
        return tapRootAssetService
    }

}

module.exports = TaprootAssetsInstance;