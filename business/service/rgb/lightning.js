const rgbClient = require("./client")

async function listChannels() {
  const ret = await rgbClient.lightning.listChannels()
  return ret
}
/*
"peer_pubkey_and_opt_addr": "031eb3863cfab3a41dcc5107df4eecc4a1fb118c2a71618b33e0a073d10fb3f10b@34.84.66.29:9736",
  "capacity_sat": 3010000,
  "push_msat": 1500000,
  "asset_amount": 10000000,
  "asset_id": "rgb:njloAuGT-PtzPz8W-JgnLSuE-I~xgPCs-NYbra7Y-Y6bXGv0",
  "public": true,
  "with_anchors": true,
  "fee_base_msat": 0,
  "fee_proportional_millionths": 0,
  "temporary_channel_id": "a8b60c8ce3067b5fc881d4831323e26751daec3b64353c8df3205ec5d838f2c4" */

/*   async function openChannel({
    peer_pubkey_and_opt_addr,
    capacity_sat,
    push_msat,
    asset_amount,
    asset_id,
    public,
    with_anchors,
    fee_base_msat,
    fee_proportional_millionths,
}) {
  const ret = await rgbClient.lightning.openChannel({
    peer_pubkey_and_opt_addr,
    capacity_sat,
    push_msat=,
    asset_amount,
    asset_id,
  })
} */

module.exports = {
  listChannels,
}
