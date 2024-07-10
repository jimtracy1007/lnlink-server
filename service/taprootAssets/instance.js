const TaprootAsset = require('./index.js');

const host = process.env.GRPC_HOST;


class TaprootAssetsInstance {
    static instance = null;
    static getInstance() {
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
    }

}

module.exports = TaprootAssetsInstance;