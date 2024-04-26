const ReconnectingWebSocket = require('reconnecting-websocket');
const WS = require('ws');
const options = {
    WebSocket: WS,
    connectionTimeout: 4000,
    startClosed: false,
    minUptime: 5 * 1000,
    debug: false
}
class NSTWebsocket extends ReconnectingWebSocket {
    constructor(url) {
        super(url, [], options)
    }
}
module.exports = NSTWebsocket