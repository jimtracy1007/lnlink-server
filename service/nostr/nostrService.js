//require('dotenv').config({ path: '../../.env.dev' })

const { nip19, nip04 } = require("nostr-tools");
const { insertCommand, updateCommand, getUnReplayEvents } = require('../db/lndSqliteService.js');
const { relays, pool, execSendMessage } = require("../../utils/nostrPool.js");
//const fs = require('fs');
const dayjs = require('dayjs');
const { lndMathodMap } = require('./lndService.js');
const { EVENT_HANDLE_STATUS } = require('../../constants/index.js')
const fs = require('fs')
const path = require('path')
const { getConfigFilePath } = require('../../utils/index.js')
const { resiterNodeLoop } = require('./nostrAssetsService.js')
// parse message like:getinfo --parmasA paramsAalue --parmasB parmasBValue --parmasC paramsCValue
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
  const callRet = await willExecCommand.method(paramsObj).catch(e => {
    return e.message
  })
  return typeof callRet === 'object' ? JSON.stringify({ code: 0, data: callRet, msg: 'success' }, null, 2) : JSON.stringify({ code: 500, data: null, msg: callRet })
};

const isReadOnlyCommand = async (command) => {
  const lowerCaseCommand = command.toLowerCase();
  const reg = /\s+/g;
  const formatCommand = lowerCaseCommand.replace(reg, ' ');
  const methodMap = lndMathodMap();
  const methodName = formatCommand === 'show command list' ? 'show command list' : formatCommand.split(' ')[1];

  if (methodName !== 'show command list' && methodMap[methodName]) {
    const ret = await methodMap[methodName]();
    return ret?.readonly
  }
  return true
}

const replayEvent = async (eventId, decryptContent, lndConfig, subFrom, isReadOnly) => {
  try {
    if (!isReadOnly) {
      await updateCommand(eventId, { status: EVENT_HANDLE_STATUS.REPLAYING })
    }
    const retMsg = await getRepayByMessage(decryptContent?.toLowerCase()).catch(async e => {
      if (!isReadOnly) {
        console.log(`Replay ${decryptContent} error at ${dayjs().format('YYYY-MM-DD HH:mm:ss')}:${e.message}`)
        const retUpdateStep4 = await updateCommand(eventId, { status: EVENT_HANDLE_STATUS.ERROR, replayErr: e.message })
        if (retUpdateStep4) {
          console.log('update event status to 4 success.')
        } else {
          console.log('update event status to 4 failed.')
        }
      }
    });
    if (!decryptContent.includes('password')) {
      console.log(`Replay ${decryptContent} success at ${dayjs().format('YYYY-MM-DD HH:mm:ss')}.`)
    } else {
      console.log(`Get Active command at ${dayjs().format('YYYY-MM-DD HH:mm:ss')}.`)
    }

    if (retMsg) {
      const replayEvent = await execSendMessage({ message: retMsg, sendToNostrAddress: subFrom, robotPrivatekey: lndConfig.wrappersk, replayEventId: eventId }).catch(e => {
        console.log(e.message);
      });

      if (!isReadOnly) {
        const retUpdateStep3 = await updateCommand(eventId, { replayMsg: retMsg, replayEventId: replayEvent.id, status: EVENT_HANDLE_STATUS.SUCCESS })
        if (retUpdateStep3) {
          console.log('update event status to 3 success.')
        } else {
          console.log('update event status to 3 failed.')
        }
      }
    }
  } catch (e) {
    if (!decryptContent.includes('password')) {
      console.log(`Replay ${decryptContent} error at ${dayjs().format('YYYY-MM-DD HH:mm:ss')}:${e.message}`)
    } else {
      console.log(`Get Active command at ${dayjs().format('YYYY-MM-DD HH:mm:ss')}.`)
    }
    if (!isReadOnly) {
      const retUpdateStep4 = await updateCommand(eventId, { status: EVENT_HANDLE_STATUS.ERROR, replayErr: e.message })
      if (retUpdateStep4) {
        console.log('update event status to 4 success.')
      } else {
        console.log('update event status to 4 failed.')
      }
    }
  }

}

const parseEvent = async (event, lndConfig, subFrom) => {
  try {
    const content = event.content;
    const eventTo = event.tags?.find(item => item[0] === 'p')?.[1];
    const replayProxyAddr = event.tags?.find(item => item?.[0] === 'a')?.[1]
    const npubEventTo = eventTo ? nip19.npubEncode(eventTo) : null;
    let decryptContent = await nip04.decrypt(lndConfig.wrappersk, subFrom, content);
    if (!decryptContent.includes('password')) {
      console.log(`Get ${decryptContent} at ${dayjs().format('YYYY-MM-DD HH:mm:ss')}.`)
    } else {
      console.log(`Get ${decryptContent.split(' ')?.[1]} at ${dayjs().format('YYYY-MM-DD HH:mm:ss')}.`)
    }

    const npubSubFrom = nip19.npubEncode(subFrom);
    const isReadOnly = await isReadOnlyCommand(decryptContent);
    if (!isReadOnly) {
      const retInsert = await insertCommand(event.id, decryptContent, npubSubFrom, npubEventTo).catch(e => {
        console.log(e.message);
      });
      if (retInsert.changes === 1) {
        console.log('insert success.')
      }
    }
    const relpayTo = replayProxyAddr ? replayProxyAddr : subFrom
    await replayEvent(event.id, decryptContent, lndConfig, relpayTo, isReadOnly)
  } catch (e) {
    console.log("🚀 ~ onSubevent ~ e.message:", e?.message)
  }
}
const keepAlive = (lndConfig, h) => {
  const heartbeatMessage = { type: 'ping' };
  setInterval(async () => {
    try {
      await execSendMessage({ kind: 1, message: JSON.stringify(heartbeatMessage), robotPrivatekey: lndConfig.wrappersk }).catch(e => {
        console.log('Failed to send heartbeat,relayConnect', e.message);
        h?.close();
      });
      console.log(`Sent heartbeat at ${Date.now()}.`);
    } catch (error) {
      console.error('Failed to send heartbeat:', error);
    }
  }, 30 * 1000);

  process.on('beforeExit', () => clearInterval(heartbeatIntervalId));
};

const handleUnReplayEvents = async () => {
  const unReplayEvents = await getUnReplayEvents();
  console.log("🚀 ~ unReplayEvents:", unReplayEvents)
  // for (const event of unReplayEvents) {
  //   await replayEvent(event.event_id, event.decrypt_content, event.lnd_config, event.sub_from, event.is_readonly)
}

const onSubevent = async () => {
  const { lndConfigFilePath } = getConfigFilePath()
  //const macaroonFilePath = macaroonPath
  console.log('Start listener nostr event...')
  if (!fs.existsSync(lndConfigFilePath)) {
    console.log('You should init wallet first.');
    console.log(`
      click 'http://127.0.0.1:${process.env.PORT}' to init wallet
    `)
    return
  }

  const lndConfig = JSON.parse(fs.readFileSync(lndConfigFilePath, 'utf8'));
  const subFrom = nip19.decode(lndConfig.wrapperOwner).data
  const p = nip19.decode(lndConfig.wrapperNostrAddr).data
  let timer = null;
  let h = null;
  const relayConnect = async () => {
    h = pool.subscribeMany([...relays], [{
      kinds: [4],
      since: dayjs().unix(),
      authors: [subFrom],
      '#p': [p]
    }], {

      onevent: async (event) => {
        parseEvent(event, lndConfig, subFrom)
      },
      onerror: async (err) => {
        console.log(`Onerror:Relay connection error at ${dayjs().format('YYYY-MM-DD HH:mm:ss')}:${err.message}`);
        clearTimeout(timer);
        timer = setTimeout(async () => {
          await relayConnect().catch(e => {
            console.log('relayConnect error', e.message)
          })
        }, 500);
      },
      onclose: (reason) => {
        console.log(`Onclose:relay connection closed at ${dayjs().format('YYYY-MM-DD HH:mm:ss')}:${reason}`);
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
  keepAlive(lndConfig, h);
  resiterNodeLoop();
};
module.exports = {
  onSubevent
};
