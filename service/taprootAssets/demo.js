// @ts-nocheck
const LND = require('../lnd/index.js');
const TaprootAsset = require('./index.js');
const wrapperEvent = require('../../utils/wrapperEvent.js');
const lnd = new LND({
  host: 'localhost:10009',
  certFilePath: '/Users/wjl/Documents/gamichi/2024/lnd-nostr-wrapper/docker/volumes/jim/lnd/tls.cert',
  macaroonFilePath: '/Users/wjl/Documents/gamichi/2024/lnd-nostr-wrapper/docker/volumes/jim/lnd/data/chain/bitcoin/regtest/admin.macaroon',
  //macaroonStr: '0201036c6e6402f801030a104444084c5322fa5f7507b289ebe3bd371201301a160a0761646472657373120472656164120577726974651a130a04696e666f120472656164120577726974651a170a08696e766f69636573120472656164120577726974651a210a086d616361726f6f6e120867656e6572617465120472656164120577726974651a160a076d657373616765120472656164120577726974651a170a086f6666636861696e120472656164120577726974651a160a076f6e636861696e120472656164120577726974651a140a057065657273120472656164120577726974651a180a067369676e6572120867656e65726174651204726561640000062062898502feecbdbc99f470c4a01ed8817aef66e5894f621dc1000d389d66881b',
})
const lightningService = lnd.getLightningService();
const tpra = new TaprootAsset({

  host: 'localhost:10009',
  macaroonStr: '0201036c6e64028503030a104b44084c5322fa5f7507b289ebe3bd37121431383434313932313339323337313832373030301ad9020a0375726912222f7461707270632e546170726f6f744173736574732f41646472526563656976657312202f7461707270632e546170726f6f744173736574732f4465636f64654164647212242f7461707270632e546170726f6f744173736574732f466574636841737365744d657461121d2f7461707270632e546170726f6f744173736574732f476574496e666f12202f7461707270632e546170726f6f744173736574732f4c69737441737365747312222f7461707270632e546170726f6f744173736574732f4c69737442616c616e636573121f2f7461707270632e546170726f6f744173736574732f4c6973745574786f73121d2f7461707270632e546170726f6f744173736574732f4e65774164647212202f7461707270632e546170726f6f744173736574732f51756572794164647273121f2f7461707270632e546170726f6f744173736574732f53656e644173736574000006209a16715457200786aada7ee58936e1ef58cdcb0b31d8941e5de041226caf5f24',
  //certFilePath: '/Users/wjl/Documents/gamichi/2024/lnd-nostr-wrapper/docker/volumes/lit/tls.cert',
  //macaroonFilePath: '/Users/wjl/Documents/gamichi/2024/lnd-nostr-wrapper/docker/volumes/tapd/data/regtest/admin.macaroon',
  //macaroonFilePath: '/Users/wjl/Documents/gamichi/2024/lnd-nostr-wrapper/docker/volumes/lit/regtest/lit.macaroon',
})

const bakeTarcMacaroon = async () => {
  const permissions = [
    { entity: 'uri', action: '/taprpc.TaprootAssets/GetInfo' },
    { entity: 'uri', action: '/taprpc.TaprootAssets/ListBalances' },
    { entity: 'uri', action: '/taprpc.TaprootAssets/NewAddr' },
    { entity: 'uri', action: '/taprpc.TaprootAssets/DecodeAddr' },
    { entity: 'uri', action: '/taprpc.TaprootAssets/SendAsset' },
    { entity: 'uri', action: '/taprpc.TaprootAssets/ListAssets' },
    { entity: 'uri', action: '/taprpc.TaprootAssets/FetchAssetMeta' },
    { entity: 'uri', action: '/taprpc.TaprootAssets/QueryAddrs' },
    { entity: 'uri', action: '/taprpc.TaprootAssets/AddrReceives' },
    { entity: 'uri', action: '/taprpc.TaprootAssets/ListUtxos' }
  ];
  const bakeMacaroonRequest = {
    permissions,
    root_key_id: '18441921392371827000'
  };

  const tpraMacaroon = await lightningService.bakeMacaroon(bakeMacaroonRequest);
  const bufferBakeMacaroon = tpraMacaroon?.macaroon
  console.log("🚀 ~ bakeTarcMacaroon ~ tpraMacaroon:", bufferBakeMacaroon.toString('hex'))
}

const testLnd = async () => {
  const TREAT_ID = Buffer.from('0f8b9bb57522a824746b2ce364ae606ad433bc36db66ab86756e0e156a1ed34d', 'hex')
  const tapdMacaroon = '0201047461706402ca01030a10963d02e888e94646f9c630d2c009632e1201301a180a09616464726573736573120472656164120577726974651a150a06617373657473120472656164120577726974651a110a086368616e6e656c73120577726974651a150a066461656d6f6e120472656164120577726974651a130a046d696e74120472656164120577726974651a150a0670726f6f6673120472656164120577726974651a120a03726671120472656164120577726974651a170a08756e6976657273651204726561641205777269746500000620f1746eda93a84ed71a12f3bf74cc13f1898f19932952618b09caa39318f379a0'
  const decodeMaroon = lightningService
  //await bakeTarcMacaroon();
  //const tpraService = tpra.getTaprootAssetService();
  /*   const retGetInfo = await tpraService.getInfo();
    console.log("🚀 ~ testLnd ~ retGetInfo:", retGetInfo) */

  /* const retListBalances = await tpraService.listBalances({
    asset_id: TREAT_ID
  });
  console.log("🚀 ~ testLnd ~ retListBalances:", retListBalances?.asset_balances) */
  /* 
    const retNewAddr = await tpraService.newAddr({
      asset_id: TREAT_ID,
      amt: 1000
    })
    console.log("🚀 ~ testLnd ~ retNewAddr:", retNewAddr) */


  /* const listAssetsRet = await tpraService.listAssets({});
  console.log("🚀 ~ testLnd ~ listAssetsRet:", listAssetsRet) */
}
testLnd();