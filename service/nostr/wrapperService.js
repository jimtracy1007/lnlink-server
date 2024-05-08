const fs = require('fs');
const { getConfigFilePath, sleep } = require('../../utils/index.js')
// const events = require('events');
// const emitter = new events.EventEmitter();
const { nip19, generateSecretKey, getPublicKey, nip04 } = require("nostr-tools")
const { relays, pool, execSendMessage } = require("../../utils/nostrPool.js");
const dayjs = require('dayjs');

const { insertNWC, getNWCList, insertEvent, getUnReplayEvents, updateEvent } = require('../db/lndSqliteService.js')
const nwcMethodMap = require('./nwcCall.js')
const { NWC_SUPPORT, EVENT_HANDLE_STATUS } = require('../../constants/index.js')
const { resiterNodeLoop } = require('./nostrAssetsService.js')
const { getRepayByMessage, keepAlive } = require('./nostrService.js')
const generateNWCStr = async () => {
    const { lndConfigFilePath } = getConfigFilePath()
    if (!fs.existsSync(lndConfigFilePath)) {
        throw new Error('Please init the wallet first.')
    }
    const lndConfig = JSON.parse(fs.readFileSync(lndConfigFilePath, 'utf8'))
    const { wrapperNostrAddr } = lndConfig;
    const p = nip19.decode(wrapperNostrAddr).data
    const relay = relays[0]
    const skBuffer = generateSecretKey();
    const secret = Buffer.from(skBuffer).toString('hex')
    const pubkey = getPublicKey(secret);
    const retInsert = await insertNWC({ pubkey, sk: secret, relay }).catch(e => {
        console.log(e.message);
    });
    if (retInsert === 1) {
        console.log('insert new nwc success.');
        return { connectStr: `nostr+walletconnect://${p}?relay=${relay}&secret=${secret}` }
    }
    throw new Error('Get nwc error')
}


const sendInfo = async (sk) => {
    await execSendMessage({
        message: NWC_SUPPORT.join(' '),
        kind: 13194,
        robotPrivatekey: sk,
    })
}

const parseEvent = async (event, sk) => {
    try {
        const content = event.content;
        const subFrom = event.from;
        // update event status
        const updateRet = await updateEvent(event.id, { status: EVENT_HANDLE_STATUS.REPLAYING });
        if (updateRet < 1) {
            throw new Error(`update event to ${EVENT_HANDLE_STATUS.REPLAYING} status error`)
        }
        let decryptContent = await nip04.decrypt(sk, subFrom, content);

        const objDecrypt = JSON.parse(decryptContent)
        if (event.kind === 23194) {
            const { method, params } = objDecrypt
            if (!method) {
                throw new Error('error decryptContent')
            }
            const nwcMethodList = nwcMethodMap();
            let ret = null
            if (!nwcMethodList[method]) {
                ret = {
                    result_type: method,
                    error: {
                        code: 'NOT_IMPLEMENTED',
                        message: 'Method not supported'
                    },
                    result: null
                }

            } else {
                ret = await nwcMethodList[method](params)
                console.log(`🚀 ~ parseEvent ${method}:`, 'success')
            }

            const replayEvent = await execSendMessage({ message: JSON.stringify(ret), sendToNostrAddress: subFrom, robotPrivatekey: sk, replayEventId: event.eventId, kind: 23195 })
            const updateRetSuc = await updateEvent(event.id, { status: EVENT_HANDLE_STATUS.SUCCESS, replayEventId: replayEvent.id });

            if (updateRetSuc < 1) {
                throw new Error('update event status error')
            }
        } else if (event.kind === 4) {

        }

        return {
            result: true
        }
    } catch (e) {
        console.log("🚀 NWC::: ~ handleEvent ~ e.message:", e?.message)
        updateEvent(event.id, { status: EVENT_HANDLE_STATUS.ERROR, replayErr: e?.message });
    }
}
const intervalParseEvent = async () => {
    try {
        const { lndConfigFilePath } = getConfigFilePath()
        const lndConfig = JSON.parse(fs.readFileSync(lndConfigFilePath, 'utf8'));
        while (true) {
            const sk = lndConfig.wrappersk
            const unhandleEvent = await getUnReplayEvents(5);
            if (unhandleEvent.length > 0) {
                for (const event of unhandleEvent) {
                    await parseEvent(event, sk);
                    await sleep(200);
                }
            } else {
                await sleep(500);
            }
        }
    } catch (e) {
        console.log('intervalParseEvent error', e.message)
        await sleep(1000);
        intervalParseEvent();
    }

}

const getSubList = async () => {
    const nwcList = await getNWCList().catch(e => {
        console.log('getNWCList error', e.message)
        return []
    })
    return nwcList.map(item => item.pubkey)
}

const listenerEvent = async () => {
    const { lndConfigFilePath } = getConfigFilePath()
    //const macaroonFilePath = macaroonPath
    console.log('Start listener nwc nostr event...')
    if (!fs.existsSync(lndConfigFilePath)) {
        console.warn('lndconfig.json not found');
        return
    }
    const lndConfig = JSON.parse(fs.readFileSync(lndConfigFilePath, 'utf8'));

    await sendInfo(lndConfig.wrappersk).catch(e => {
        console.log('sendInfo error', e.message)
    })
    const p = nip19.decode(lndConfig.wrapperNostrAddr).data
    let h = null;

    const relayConnect = async () => {
        h = pool.subscribeMany([...relays], [{
            kinds: [4, 23194],
            since: dayjs().unix(),
            '#p': [p]
        }], {
            onevent: async (event) => {
                let subFromArr = await getSubList()
                console.log('event.pubkey', event.pubkey)
                if (subFromArr.includes(event.pubkey)) {
                    //store event
                    const ret = await insertEvent(event).catch(e => {
                        console.error(`insertEvent ${event.id} error`, e.message)
                    });
                    console.log(`🚀 ~ onevent:${event.id} ~store ${ret > 0 ? 'success' : 'failed'}:`)
                }
            },
            onclose: (reason) => {
                console.log(`NWC Onclose:relay connection closed at ${dayjs().format('YYYY-MM-DD HH:mm:ss')}:${reason}`);
                setTimeout(async () => {
                    await relayConnect().catch(e => {
                        console.log('relayConnect error', e.message)
                    })
                }, 500);
            },
        })
    }
    await relayConnect().catch(e => {
        console.log('relayConnect error', e.message)
    });
    intervalParseEvent();
    resiterNodeLoop();
};



module.exports = {
    listenerEvent,
    generateNWCStr
}
