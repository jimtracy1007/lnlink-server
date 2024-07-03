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
        return TaprootAssetsInstance.getInstance().getTaprootAssetService();
    }


}

module.exports = TaprootAssetsInstance;