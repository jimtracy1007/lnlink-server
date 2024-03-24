//require('dotenv').config({ path: '../../.env.dev' })

const { Relay, nip19, nip04, getPublicKey, useWebSocketImplementation } = require("nostr-tools")
useWebSocketImplementation(require('ws'))
const { relays, execSendMessage } = require("../../utils/nostrPool.js");
//const fs = require('fs');
const dayjs = require('dayjs');
const lndMathodMap = require('./lndMethodMap.js');
const { insertCommand, updateCommand } = require('../db/lndSqliteService.js');
const { sleep } = require('../../utils/index.js');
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
      acc[arr[index].replace('--', '')] = arr[index + 1];
    }
    return acc;
  }, {});
  const willExecCommand = methodMap[command]();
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
  return typeof callRet === 'object' ? JSON.stringify(callRet, null, 2) : callRet
};

const isReadOnlyCommand = (command) => {
  const lowerCaseCommand = command.toLowerCase();
  const reg = /\s+/g;
  const formatCommand = lowerCaseCommand.replace(reg, ' ');
  const methodMap = lndMathodMap();

  const methodName = formatCommand === 'show command list' ? 'show command list' : formatCommand.split(' ')[1];


  if (methodName !== 'show command list' && methodMap[methodName]) {
    return methodMap[methodName]().readonly;
  }
  return true
}
const onSubevent = async () => {
  const subFrom = nip19.decode(process.env.SUB_USER).data

  const relayConnect = async () => {
    console.time('run')
    const relay = await Relay.connect(relays[0]);
    relay.onclose = async () => {
      console.log('relay close---')
      console.timeEnd('run')
      await relayConnect()
    }
    relay.subscribe([
      {
        kinds: [4],
        since: dayjs().unix() - 1,
        authors: [subFrom]
      }
    ], {
      onevent: async (event) => {

        try {
          const content = event.content;
          const decryptContent = await nip04.decrypt(process.env.MESSAGE_PRIVATE_KEY, subFrom, content);
          const npubSubFrom = nip19.npubEncode(subFrom);
          console.log("🚀 ~ onevent: ~ npubSubFrom:", decryptContent)
          const isReadOnly = isReadOnlyCommand(decryptContent);

          if (!isReadOnly) {
            const retInsert = await insertCommand(event.id, decryptContent, npubSubFrom).catch(e => {
              console.log(e.message);
            });
            if (retInsert.changes === 1) {
              console.log('insert success.')
            }
          }

          const retMsg = await getRepayByMessage(decryptContent?.toLowerCase()).catch(e => {
            return e.message;
          });
          if (retMsg) {
            if (!isReadOnly) {
              const retUpdateStep2 = await updateCommand(event.id, { replayMsg: retMsg, status: 2 })
              if (retUpdateStep2.changes === 1) {
                console.log('update event status to 2 success.')
              } else {
                console.log('update event status to 2 failed.')
              }
            }
            await execSendMessage({ message: retMsg, sendToNostrAddress: subFrom, robotPrivatekey: process.env.MESSAGE_PRIVATE_KEY }).catch(e => {
              console.log(e.message);
            });
            if (!isReadOnly) {
              const retUpdateStep3 = await updateCommand(event.id, { status: 3 })
              if (retUpdateStep3.changes === 1) {
                console.log('update event status to 3 success.')
              } else {
                console.log('update event status to 3 failed.')
              }
            }
          }
        } catch (e) {
          console.log("🚀 ~ onSubevent ~ e.message:", e?.message)
        }
      },
      onclose: async () => {
        console.log('sub close 1---')
        //await relayConnect()
      },
    });
  }

  await relayConnect().catch(e => {
    console.log(e.message)
  });
};

onSubevent();
module.exports = {
  onSubevent
};
