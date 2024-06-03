const fs = require('fs');
const { getConfigFilePath, sleep } = require('../../utils/index.js')
const { nip19, nip04 } = require("nostr-tools")
const { relays, pool, execSendMessage } = require("../../utils/nostrPool.js");
const dayjs = require('dayjs');
const { lndMathodMap } = require('./lndService.js');
const { getNWCList, insertEvent, getUnReplayEvents, updateEvent } = require('../db/lndSqliteService.js')
const nwcMethodMap = require('./nwcCall.js')
const { NWC_SUPPORT, EVENT_HANDLE_STATUS } = require('../../constants/index.js')
const { resiterNodeLoop } = require('./nostrAssetsService.js')

const getRepayByMessage = async (message) => {
    const methodMap = lndMathodMap();
    if (message === 'show command list') {
        const allCommandList = Object.keys(methodMap).map(item => `lnd ${item}`);
        return `command list: ${allCommandList.join(',')}`;
    }
    const reg = /^lnd\s[a-zA-Z]+(\s--\w+\s+\S+)*/;
    if (!reg.test(message)) {
        return 'command format error, Example: lnd getinfo or lnd getinfo --parmasA paramsAalue'
    }
    const messageArr = message.replace(/\s+/g, ' ').split(' ');
    const command = messageArr[1];
    if (!methodMap[command]) {
        return 'no command'
    }
    const paramsObj = messageArr.slice(2).reduce((acc, cur, index, arr) => {
        if (index % 2 === 0) {
            let value = arr[index + 1]
            if (value === 'false') {
                value = false
            }
            if (value === 'true') {
                value = true
            }
            acc[arr[index].replace('--', '')] = value;
        }
        return acc;
    }, {});
    let willExecCommand = null;
    try {
        willExecCommand = await methodMap[command]()
    } catch (e) {
        return e.message
    }

    if (!willExecCommand) {
        return 'no command'
    }
    if (willExecCommand.argNames.length > 0 && !Object.keys(paramsObj).length) {
        const argNames = willExecCommand.argNames;
        const argStr = argNames.reduce((acc, cur) => {
            return `${acc} --${cur} ${cur}Value`
        }, '');
        return `Missing parameters, Example: ${command} ${argStr}`
    }
    let error = null

    const callRet = await willExecCommand.method(paramsObj).catch(e => {
        console.error('❌ ~ getRepayByMessage ~ e.message:', e.message)
        error = e.message
    })
    if (error) {
        return JSON.stringify({ code: 500, data: null, msg: error })
    }
    return JSON.stringify({ code: 0, data: callRet, msg: 'success' }, null, 2)
};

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

        if (event.kind === 23194) {
            const objDecrypt = JSON.parse(decryptContent)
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
            const tags = JSON.parse(event.tags);
            const replayProxyAddr = tags?.find(item => item?.[0] === 'a')?.[1]
            const subFrom = event.from
            const replayTo = replayProxyAddr ? replayProxyAddr : subFrom
            const retMsg = await getRepayByMessage(decryptContent?.toLowerCase())
            if (retMsg) {
                const replayEvent = await execSendMessage({ message: retMsg, sendToNostrAddress: replayTo, robotPrivatekey: sk, replayEventId: event.eventId })
                const updateRetSuc = await updateEvent(event.id, { status: EVENT_HANDLE_STATUS.SUCCESS, replayEventId: replayEvent.id });
                if (updateRetSuc < 1) {
                    throw new Error('update event status error')
                }
            }
        }

        return {
            result: true
        }
    } catch (e) {
        console.log("❌ ListenerEvent::: ~ handleEvent ~ e.message:", e?.message)
        updateEvent(event.id, { status: EVENT_HANDLE_STATUS.ERROR, replayErr: e?.message });
    }
}
/* const intervalParseEvent = async () => {
    try {
        const { lndConfigFilePath } = getConfigFilePath()
        const lndConfig = JSON.parse(fs.readFileSync(lndConfigFilePath, 'utf8'));
        while (true) {
            const sk = lndConfig.wrappersk
            const unhandleEvent = await getUnReplayEvents(5);
            if (unhandleEvent.length > 0) {
                for (const event of unhandleEvent) {
                    await parseEvent(event, sk);
                    await sleep(500);
                }
            } else {
                await sleep(500);
            }
        }
    } catch (e) {
        console.log('❌intervalParseEvent error', e.message)
        await sleep(1000);
        intervalParseEvent();
    }

} */
const intervalParseEvent = async () => {
    try {
        const { lndConfigFilePath } = getConfigFilePath();
        const lndConfig = JSON.parse(fs.readFileSync(lndConfigFilePath, 'utf8'));
        const sk = lndConfig.wrappersk;


        async function processSingleEvent(event) {
            try {
                await parseEvent(event, sk);
            } catch (e) {
                console.error('Error processing event:', e);
            }
        }

        while (true) {
            const unhandledEvents = await getUnReplayEvents(2);
            //console.log("🚀 ~ intervalParseEvent ~ unhandledEvents:", unhandledEvents)
            if (unhandledEvents.length > 0) {
                for (const event of unhandledEvents) {
                    await sleep(300)
                    processSingleEvent(event).catch(e => console.error('Promise error in processSingleEvent:', e));
                }
            } else {
                await sleep(500)
            }

        }
    } catch (e) {
        console.log('❌intervalParseEvent error', e.message);
        await sleep(1000);
        intervalParseEvent();
    }
};

const getSubList = async (wrapperOwner) => {

    const nwcList = await getNWCList().catch(e => {
        console.log('❌getNWCList error', e.message)
        return []
    })
    const decodeOwner = nip19.decode(wrapperOwner).data
    const nwcPubkey = nwcList.map(item => item.pubkey);
    return [...nwcPubkey, decodeOwner]
}

const listenerEvent = async () => {
    const { lndConfigFilePath } = getConfigFilePath()
    //const macaroonFilePath = macaroonPath
    console.log('Start listener wrapper nostr event...')
    if (!fs.existsSync(lndConfigFilePath)) {
        console.log('You should init wallet first.');
        console.log(`
          click 'http://127.0.0.1:${process.env.PORT}' to init wallet
        `)
        return
    }
    const lndConfig = JSON.parse(fs.readFileSync(lndConfigFilePath, 'utf8'));

    await sendInfo(lndConfig.wrappersk).catch(e => {
        console.log('❌sendInfo error', e.message)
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
                let subFromArr = await getSubList(lndConfig.wrapperOwner)

                if (subFromArr.includes(event.pubkey)) {
                    //store event
                    const ret = await insertEvent(event).catch(e => {
                        console.error(`❌insertEvent ${event.id} error`, e.message)
                    });
                    console.log(`🚀 ~ onevent:${event.id} ~store ${ret > 0 ? 'success' : 'failed'}:`)
                }
            },
            onclose: (reason) => {
                console.log(`ListenerEvent Onclose:relay connection closed at ${dayjs().format('YYYY-MM-DD HH:mm:ss')}:${reason}`);
                setTimeout(async () => {
                    await relayConnect().catch(e => {
                        console.log('❌relayConnect error', e.message)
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
    listenerEvent
}
