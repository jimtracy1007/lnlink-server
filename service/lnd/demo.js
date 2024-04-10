// @ts-nocheck
const Long = require("long");
const path = require('path')


const LND = require('./index.js');
const { convertBuffers } = require("../../utils/index.js");
const certFilePath = path.join(__dirname, '../../files/tls.cert');
const macaroonFilePath = path.join(__dirname, '../../files/admin.macaroon');

const voltageMacaroonstr = '0201036c6e6402f801030a10e5dd285ab80c2895a51bd141d785b7c11201301a160a0761646472657373120472656164120577726974651a130a04696e666f120472656164120577726974651a170a08696e766f69636573120472656164120577726974651a210a086d616361726f6f6e120867656e6572617465120472656164120577726974651a160a076d657373616765120472656164120577726974651a170a086f6666636861696e120472656164120577726974651a160a076f6e636861696e120472656164120577726974651a140a057065657273120472656164120577726974651a180a067369676e6572120867656e65726174651204726561640000062051f901b7b768b467c1d2a5e86a3cb06bc40a6583d682b423a8267997513e02a4'
const lnd = new LND({
  /* host: 'tapd.nostrassets.com:10029',
  macaroonFilePath: path.join(__dirname, '../../taprootAssets/admin.macaroon') */
  host: '127.0.0.1:10004',
  macaroonFilePath: '/Users/wjl/.polar/networks/2/volumes/lnd/carol/data/chain/bitcoin/regtest/admin.macaroon',
  certFilePath: '/Users/wjl/.polar/networks/2/volumes/lnd/carol/tls.cert'
  /*  host: 'test-lnd-3.t.voltageapp.io:10009',
   macaroonStr: voltageMacaroonstr */

})
const lightningService = lnd.getLightningService();
const walletKitService = lnd.getWalletKitService();

const testLnd = async () => {


  // alice node_pubkey:0236e5f29d0144bfba4425bb5d0d8a318cf1a4765af56944037e8d3d50488fbf27
  // bob node_pubkey:033bd7f4cc2269e91792c5f7b25c183f7d52c19b8e1a1da2bc936742a18b231985


  /*  const info = await lightningService.getInfo().catch(err => {
     console.log(err.message)
   })
   console.log('info', info) */

  /* const info = await lightningService.getNodeInfo({
    pub_key: '03837e60d6dc628b72f13d45325cb9ec0a2acfa618075e549c5191d5f0451210e4'
  }).catch(err => {
    console.log(err.message)
  })
  console.log('info', JSON.stringify(info)) */




  /*   const balanceRet = await lightningService.channelBalance().catch(err => {
      console.log(err.message)
    })
    console.log('balance', balanceRet) */





  /* const chainId = 1309518348746752
  const chanInfoRet = await lightningService.getChanInfo({chain_id:chainId}).catch(err=>{
    console.log(err.message)
  })

  console.log('chanInfo', chanInfoRet) */

  /*  const long = Long.fromString('1309518348746752')
   console.log("🚀 ~ testLnd ~ long:", long) */

  //const invoice = 'lnbcrt500u1pjagyhlpp58hjlse8mrr0qrd323hf5pnkmg4atj9klr2ravazmpru09speffrsdqqcqzzsxqyz5vqsp54ws0qgu8aap70csjhu9j6p3sd74aa7mw8qj4jr57fj75kjfzgweq9qyyssq22qmwxelcvqcyme38cpa8s5f5d69dqsafsfn3z8sxdn4uxtzgyyrq6hzm4zlq55d7u45l6rqh7023wakqnc28ra75y49mm83lxq0m9gqg8x99s'
  /* const addInvoiceRet = await lightningService.addInvoice({
    memo:'test',
    value:1000,
  }).catch(err=>{
    console.log(err.message)
  })
  console.log('addInvoice', addInvoiceRet) */

  /*  const listInvoicesRet = await lightningService.listInvoices()
   console.log('listInvoices', listInvoicesRet.invoices[0]) */


  /* const newAddressRet = await lightningService.newAddress({type:5}).catch(err=>{
    console.log(err.message)
  })
  console.log('newAddress', newAddressRet) */

  /* const pay_req = 'lntb200u1pjl4sw0pp58k037gc55cqypzwq6vht3gzga77wflh57xw7pc5s6ztazay6h5aqdqqcqzzsxqr23ssp5lkhlezqyvw2lpyuzq2gdr43wzmk9zdkfykw85p3r4mj2dsfz2h7s9qyyssqzdepc3wj5j622hht2ww3829pc7t8dr7srmlq0v6w44wgj48mz3cszws078th3f5g286j6j2k9tyf7ajty4xz8q07aca0wrup8rgjvzqpl4ech6'
  const decodePayReqRet = await lightningService.decodePayReq({ pay_req }).catch(err => {
    console.log(err.message)
  })
  console.log('decodePayReq', decodePayReqRet) */

  /* const r_hash = 'adc7f40004225758fbde43655ab40aa0701bf2fc671755cfae8431963c3e08ed';
  const lookupInvoiceRet = await lightningService.lookupInvoice(r_hash).catch(err=>{
    console.log(err.message)
  })
  console.log('lookupInvoice', lookupInvoiceRet) */


  /* const paymentRequest = 'lnbcrt10u1pjatvmkpp52n38c2fjwt5mnxl572a2qw2wqzakuazrq6z6atw7nfram8wwclhqdq8w3jhxaqcqzzsxqyz5vqsp5aphtf82lfcmlny40qfy4praccsd4gg8wxecesnythahqagajgg6s9qyyssqexml3z048swd824l0henmttcdcr07nvwrelzwampumckzc266d43ge9hkjfqzn55kawynpc5jgkuqvq3c7hwpqxl7t6ehkd8skac8ssp05w9uk'
  const decodePayReqRet = await lightningService.decodePayReq(paymentRequest).catch(err=>{
    console.log(err.message)
  })
  console.log('decodePayReq', decodePayReqRet) */


  /* const listPaymentsRet = await lightningService.listPayments().catch(err=>{
    console.log(err.message)
  })
  console.log('listPayments', listPaymentsRet) */

  // const payment_request = 'lnbcrt1260n1pjag6rupp5gsk8gu5avuvn42t72nsa7kqtktfcqqealrdmyvyxkvckarvn4ksqdqqcqzzsxqyz5vqsp5ygnsqqppdjq375anuw6s64fvl0c6dqyvy0hyupn0yylhhgkehtms9qyyssqwh2n4sq69kkjqmqtx8rhd8mv5nlye57gtjf5yck4a9lhjjc99nm4pvvwsxul3kmhghzeakyqpntq3f9r5tx4y5c6mv0qmt8xfzcdl5sqptz3kx'
  /* const decodePayReq = await lightningService.decodePayReq(payment_request)
  console.log('decodePayReq', decodePayReq) */

  /*  const payment = {
     payment_request:payment_request,
   }
   const sendPaymentRet = await lightningService.sendPaymentSync(payment).catch(err=>{
     console.log(err.message)
   })
   console.log('sendPayment', sendPaymentRet) */


  /* const listChannelsRet = await lightningService.listChannels({}).catch(err => {
    console.log(err.message)
  })
  console.log('listChannels', listChannelsRet) */

  /* const closeChannelRet = await lightningService.closeChannel({ channel_point_str: '93bcc78342b7d261f2eb9ae01a1cdbc64783ebe951029d58b9f9c40cd8eea9c8:0' }).catch(e => {
    console.log(e.message)
  })
  console.log("🚀 ~ testLnd ~ closeChannelRet:", closeChannelRet) */

  /*  const retListPeers = await lightningService.listPeers({}).catch(e => {
     console.log(e.message)
   })
   console.log("🚀 ~ testLnd ~ retListPeers:", retListPeers) */

  /* const connectPeerRet = await lightningService.connectPeer({
    addr: {
      pubkey: '0348995cc80da3e18517c7edcbef9ebe6a34c6fe6894e0c83aa79c62fd3a1881b0',
      host: 'h6johmhafz5cdkumjjyfynvyjqa7v7reg5ifkh5c35f36or2jlf5qlyd.onion:9735'
    },
    perm: false
  }).catch(e => {
    console.log(e.message)
  })
  console.log("🚀 ~ connectPeerRet ~ connectPeerRet:", connectPeerRet) */



  /* const walletBalanceRet = await lightningService.walletBalance()
  console.log('walletBalance', walletBalanceRet) */

  /* const openChannelRet = await lightningService.openChannelSync({ node_pubkey: '02283f3c0378279b4f13821e7b97adfdf84007a4c8fea6f53e5c64dc8fff6cffde', local_funding_amount: 20000 }).catch(e => {
    console.log(e.message)
  })
  console.log("🚀 ~ testLnd ~ openChannelRet:", openChannelRet)


  */
  //7a8cb372e2e2be721b5915ce82eb5b16bac45f97b5f38012c213d2f4cc679d7b
  //
  //const testRet = { "output_index": 0, "funding_txid_bytes": { "type": "Buffer", "data": [103, 192, 245, 236, 80, 187, 196, 239, 4, 87, 251, 26, 232, 2, 32, 244, 56, 175, 214, 21, 121, 8, 54, 51, 134, 9, 72, 21, 234, 209, 210, 75] }, "funding_txid": "funding_txid_bytes" }
  //console.log(convertBuffers(testRet))
  //console.log(hexString, bufferObj.toString('hex'));
  /* const pendingChannelsRet = await lightningService.pendingChannels().catch(e => {
    console.log(e.message)
  })
  console.log("🚀 ~ testLnd ~ pendingChannelsRet:", pendingChannelsRet) */



  // node_pubkey must be different
  /* const channels = [
    {
      node_pubkey:'033bd7f4cc2269e91792c5f7b25c183f7d52c19b8e1a1da2bc936742a18b231985',
      local_funding_amount:600000
    },
    {
      node_pubkey:'03d80e2b45798c8414852c536e9a05bd865276f135e9ced445f796021a05b0036b',
      local_funding_amount:500000
    }
  ]
  const batchOpenChannelRet = await lightningService.batchOpenChannel({channels:channels}).catch(e=>{
    console.log(e.message)
  })
  console.log("🚀 ~ testLnd ~ batchOpenChannelRet:", batchOpenChannelRet) */

  //bakeMacaroon();
  // entity-list: [onchain offchain address message peers info invoices signer macaroon uri]
  /* const bakeMacaroonRequest = {
    permissions: [{ entity: 'onchain', action: 'write' }, { entity: 'invoices', action: 'write' }]
  };
  const bakeMacarnoonRet = await lightningService.bakeMacaroon({ ...bakeMacaroonRequest }).catch(e => {
    console.log(e.message)
  })
  console.log("🚀 ~ testLnd ~ bakeMacarnoonRet:", bakeMacarnoonRet) */

  /* const listPermissionsRet = await lightningService.listPermissions().catch(e => {
    console.log(e.message)
  })
  console.log("🚀 ~ testLnd ~ listPermissionsRet:", JSON.stringify(listPermissionsRet.method_permissions)) */


  /*  const obj = { "type": "Buffer", "data": [179, 29, 232, 202, 96, 112, 149, 76, 220, 57, 235, 69, 211, 189, 147, 77, 163, 174, 193, 207, 233, 53, 14, 151, 49, 87, 6, 117, 95, 191, 14, 82] }
 
   console.log(Buffer.from(obj.data).toString('hex')) */


  const ret = await walletKitService.getTransaction({ txid: '443b1da316709e85f22008db449f47b37c028273176e931a59a104a7dab2109c' }).catch(e => {
    console.log(e.message)
  })
  console.log("🚀 ~ testLnd ~ ret:", ret)
}
testLnd();