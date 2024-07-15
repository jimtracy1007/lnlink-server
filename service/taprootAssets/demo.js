// @ts-nocheck

const TaprootAsset = require('./index.js');

const tpra = new TaprootAsset({

  host: '127.0.0.1:8443',
  certFilePath: '/Users/wjl/Documents/gamichi/2024/lnd-nostr-wrapper/docker/volumes/lit/tls.cert',
  //macaroonFilePath: '/Users/wjl/Documents/gamichi/2024/lnd-nostr-wrapper/docker/volumes/tapd/data/regtest/admin.macaroon',
  macaroonFilePath: '/Users/wjl/Documents/gamichi/2024/lnd-nostr-wrapper/docker/volumes/lit/regtest/lit.macaroon',
})


const testLnd = async () => {

  const tpraService = tpra.getTaprootAssetService();
  const retGetInfo = await tpraService.getInfo();
  console.log("🚀 ~ testLnd ~ retGetInfo:", retGetInfo)

}
testLnd();