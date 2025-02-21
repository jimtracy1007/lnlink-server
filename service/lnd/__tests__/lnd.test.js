// @ts-nocheck
const LND = require("../index.js")

let lnd
let lightningService
describe("lND_API", () => {
  beforeEach(() => {
    lnd = new LND({
      host: "127.0.0.1:10001",
      macaroonFilePath: "/Users/wjl/.polar/networks/2/volumes/lnd/alice/data/chain/bitcoin/regtest/admin.macaroon",
      certFilePath: "/Users/wjl/.polar/networks/2/volumes/lnd/alice/tls.cert",
    })
    lightningService = lnd.getLightningService()
  })
  it("addInvoice", async () => {
    const res = await lightningService.addInvoice({
      memo: "test",
      value: 1000,
    }).catch((err) => {
      console.log(err.message)
    })
    expect(res).toHaveProperty("r_hash")
  })
  it.only("lookupInvoice", async () => {
    const r_hash = "adc7f40004225758fbde43655ab40aa0701bf2fc671755cfae8431963c3e08ed"
    const lookupInvoiceRet = await lightningService.lookupInvoice(r_hash).catch((err) => {
      console.log(err.message)
    })
    expect(lookupInvoiceRet).toHaveProperty("r_hash")
  })

  it("newAddress", async () => {
    const res = await lightningService.newAddress({ type: 1 }).catch((err) => {
      console.log(err.message)
    })
    expect(res).toHaveProperty("address")
  })
  it("listInvoices", async () => {
    const res = await lightningService.listInvoices().catch((err) => {
      console.log(err.message)
    })
    expect(res).toHaveProperty("invoices")
  })
  it("getInfo", async () => {
    const res = await lightningService.getInfo().catch((err) => {
      console.log(err.message)
    })
    expect(res).toHaveProperty("identity_pubkey")
  })
  it("walletBalance", async () => {
    const res = await lightningService.walletBalance().catch((err) => {
      console.log(err.message)
    })
    expect(res).toHaveProperty("total_balance")
  })
  it("channelBalance", async () => {
    const res = await lightningService.channelBalance().catch((err) => {
      console.log(err.message)
    })
    expect(res).toHaveProperty("balance")
  })
  it("getChanInfo", async () => {
    const res = await lightningService.getChanInfo(1309518348746752).catch((err) => {
      console.log(err.message)
    })
    expect(res).toHaveProperty("channel_id")
  })
  it("closeChannel", async () => {
    const res = await lightningService.closeChannel({ channel_point_str: "cb3a50ed2da719da773f28577b09a38f0dda813f61095343da5c81cda1e8b895:0" }).catch((err) => {
      console.log(err.message)
    })
    expect(res).toHaveProperty("code")
  })
  it("openChannelSync", async () => {
    const res = await lightningService.openChannelSync({ node_pubkey: "033bd7f4cc2269e91792c5f7b25c183f7d52c19b8e1a1da2bc936742a18b231985", local_funding_amount: 100000 }).catch((err) => {
      console.log(err.message)
    })
    expect(res).toHaveProperty("funding_txid_str")
  })
  it("sendPaymentSync", async () => {
    const res = await lightningService.sendPaymentSync({ payment_request: "lnbcrt500u1pjatjstpp56z53xtmpwth827nvul9cs5almr9su0mss5eaqrp8penjrwvhwpjqdqqcqzzsxqyz5vqsp5czzx2qv4n02la8tanl4fucq8recl90at7ukzymhn0fuajqfqulks9qyyssqmmvcfzcugq2srsxgpdpga298l2syqzprx7dmfd80lr8x0cdvk36z9thdt6r3z065enty6pps6u7yxhswgde4emp80ct2j0dr7ahesfcpvdhl3u" }).catch((err) => {
      console.log(err.message)
    })
    expect(res).toHaveProperty("payment_hash")
  })
  it("batchOpenChannel", async () => {
    const channels = [
      {
        node_pubkey: "033bd7f4cc2269e91792c5f7b25c183f7d52c19b8e1a1da2bc936742a18b231985",
        local_funding_amount: 600000,
      },
      {
        node_pubkey: "03d80e2b45798c8414852c536e9a05bd865276f135e9ced445f796021a05b0036b",
        local_funding_amount: 500000,
      },
    ]
    const res = await lightningService.batchOpenChannel({ channels }).catch((err) => {
      console.log(err.message)
    })
    expect(res).toHaveProperty("funding_txids")
  })
  it("decodePayReq", async () => {
    const res = await lightningService.decodePayReq({ pay_req: "lnbcrt500u1pjatjstpp56z53xtmpwth827nvul9cs5almr9su0mss5eaqrp8penjrwvhwpjqdqqcqzzsxqyz5vqsp5czzx2qv4n02la8tanl4fucq8recl90at7ukzymhn0fuajqfqulks9qyyssqmmvcfzcugq2srsxgpdpga298l2syqzprx7dmfd80lr8x0cdvk36z9thdt6r3z065enty6pps6u7yxhswgde4emp80ct2j0dr7ahesfcpvdhl3u" }).catch((err) => {
      console.log(err.message)
    })
    expect(res).toHaveProperty("description")
  })
})
