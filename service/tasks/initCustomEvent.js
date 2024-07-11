const wrapperEvent = require('../../utils/wrapperEvent')
const { terminateableRetryExecute } = require('../../utils/executeWithRetry')
const Logger = require('../../log4js.js')
const logger = new Logger('default')
const fn = async () => {
    console.log('fn-----')
    throw new Error('fn error')
}
const listenerBakeTaprootEvent = () => {
    console.log('✅ Start listenerBakeTaprootEvent')
    wrapperEvent.on('bakeTaproot', async (bufferMacaroon) => {
        console.log('bakeTaproot event', bufferMacaroon)
        terminateableRetryExecute(fn, [], 'bakeTaproot', 0, 5000, logger)
    })
}
module.exports = { listenerBakeTaprootEvent }
