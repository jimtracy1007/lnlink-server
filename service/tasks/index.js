const { listenerEvent } = require('../core/wrapperService')
const initWrapperDb = require('../db/initWrapperDb')
const loopConnectPeer = require('./loopConnectPeer')
const { setCacheMacaroon } = require('../../utils/index')
const loopRegister = require('./loopRegister')
const loopSendNodeInfoToOfficial = require('./loopSendNodeInfoToOfficial')
const globalInit = () => {
    // if (process.env.CUR_ENV === 'local') {
    //     setCacheMacaroon('12345678')
    // }
    initWrapperDb();
    listenerEvent();
    loopConnectPeer();
    loopRegister();
    loopSendNodeInfoToOfficial();
}
module.exports = globalInit
