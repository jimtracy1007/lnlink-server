const { listenerEvent } = require('../core/wrapperService')
const initWrapperDb = require('../db/initWrapperDb')
const loopConnectPeer = require('./loopConnectPeer')
const { setCacheMacaroon } = require('../../utils/index')
const loopRegister = require('./loopRegister')
const loopSendNodeInfoToOfficial = require('./loopSendNodeInfoToOfficial')

const { getLNDConfigJson } = require('../common/index')

const logConfigInfo = () => {
    let lndConfig = null
    try {
        lndConfig = getLNDConfigJson()
    } catch (e) {
        console.log('getLNDConfigJson error:', e.message)
    }
    const CONFIG = {
        NOSTR_RELAY_URI: process.env.NOSTR_RELAY_URI,
        NETWORK: process.env.NETWORK,
        GRPC_HOST: process.env.GRPC_HOST,
        SERVICENAME: process.env.SERVICENAME,
        REMOTE_NODE: process.env.NOSTR_NODE_NPUBKEY,
        OWNER: lndConfig?.owner,
        NODE_ADDR: lndConfig?.nodeAddr,
    }
    console.log('LN_CONFIG:', CONFIG)
}
const globalInit = () => {
    /*  if (process.env.CUR_ENV === 'local') {
         setCacheMacaroon('12345678')
     } */
    logConfigInfo();
    initWrapperDb();
    listenerEvent();
    loopConnectPeer();
    loopRegister();
    loopSendNodeInfoToOfficial();
}
module.exports = globalInit
