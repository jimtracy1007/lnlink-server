const fs = require('fs');
const { getConfigFilePath } = require('../../utils/index.js')
const { nip19 } = require("nostr-tools")
const { relays, execSendMessage } = require('../../utils/nostrPool.js')

const generateNWCStr = async () => {
    const lndConfigFilePath = '../../lndconfig.json'
    const lndConfig = JSON.parse(fs.readFileSync(lndConfigFilePath, 'utf8'))
    const { wrapperNostrAddr } = lndConfig;
    const p = nip19.decode(wrapperNostrAddr).data
    const relay = relays[0]
    const secret = '451e4c0a3db3f77493c83d6a490ef4a594d9435164470ea7313ff8f8a6c8e2a5';
    //const decodeSecret = Buffer.from(nip19.decode(secret).data).toString('hex')
    //console.log("🚀 ~ generateNWCStr ~ decodeSecret:", decodeSecret)
    return `nostr+walletconnect://${p}?relay=${relay}&secret=${secret}`
}
const sendInfo = async () => {
    const nwcstr = await generateNWCStr();
    console.log('nwcstr', nwcstr)
    /* await execSendMessage({
        message: 'pay_invoice make_invoice get_info',
        kind: 13194,
        robotPrivatekey: '9508922955f6496c1f6a59c65acb88fa9b46394f78726ee87f87cdc0502f9876',
    }) */
}

const init = async () => {
    /*  await sendInfo();
     process.exit() */

}
init();