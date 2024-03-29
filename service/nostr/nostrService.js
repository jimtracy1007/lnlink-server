//require('dotenv').config({ path: '../../.env.dev' })

const { nip19, nip04 } = require("nostr-tools");
const { insertCommand, updateCommand } = require('../db/lndSqliteService.js');
const { relays, pool, execSendMessage } = require("../../utils/nostrPool.js");
//const fs = require('fs');
const dayjs = require('dayjs');
const { lndMathodMap } = require('./lndService.js');

const fs = require('fs')
const path = require('path')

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
  return typeof callRet === 'object' ? JSON.stringify(callRet, null, 2) : callRet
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

const parseEvent = async (event, lndConfig, subFrom) => {
  try {
    const content = event.content;
    const decryptContent = await nip04.decrypt(lndConfig.wrappersk, subFrom, content);
    const npubSubFrom = nip19.npubEncode(subFrom);
    console.log("🚀 ~ onevent: ~ npubSubFrom:", decryptContent)
    const isReadOnly = await isReadOnlyCommand(decryptContent);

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
    console.log(`Replay ${decryptContent} success at ${Date.now()}.`)
    if (retMsg) {
      if (!isReadOnly) {
        const retUpdateStep2 = await updateCommand(event.id, { replayMsg: retMsg, status: 2 })
        if (retUpdateStep2.changes === 1) {
          console.log('update event status to 2 success.')
        } else {
          console.log('update event status to 2 failed.')
        }
      }
      await execSendMessage({ message: retMsg, sendToNostrAddress: subFrom, robotPrivatekey: lndConfig.wrappersk }).catch(e => {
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
}
const keepAlive = (lndConfig) => {
  const heartbeatMessage = { type: 'ping' };
  setInterval(async () => {
    try {
      await execSendMessage({ kind: 1, message: JSON.stringify(heartbeatMessage), robotPrivatekey: lndConfig.wrappersk });
      console.log(`Sent heartbeat at ${Date.now()}.`);
    } catch (error) {
      console.error('Failed to send heartbeat:', error);
    }
  }, 80 * 1000);

  process.on('beforeExit', () => clearInterval(heartbeatIntervalId));
};
const onSubevent = async () => {
  const lndConfigFilePath = path.join(__dirname, '../../files/lndconfig.json')
  const macaroonFilePath = path.join(__dirname, '../../files/admin.macaroon')

  if (!fs.existsSync(lndConfigFilePath) || !fs.existsSync(macaroonFilePath)) {
    console.log('You should init wallet first.');
    console.log(`
      click 'http://127.0.0.1:${process.env.PORT}' to init wallet
    `)
    return
  }

  const lndConfig = JSON.parse(fs.readFileSync(lndConfigFilePath, 'utf8'));
  const subFrom = nip19.decode(lndConfig.wrapperOwner).data
  const p = nip19.decode(lndConfig.wrapperNostrAddr).data
  const relayConnect = async () => {
    pool.subscribeMany([...relays], [{
      kinds: [4],
      since: dayjs().unix() - 1,
      authors: [subFrom],
      '#p': [p]
    }], {
      onevent: async (event) => {
        parseEvent(event, lndConfig, subFrom)
      },
      onerror: async (err) => {
        console.log(err.message)
      },
      onclose: (reason) => {
        console.log(`relay connection closed at ${Date.now()}:${reason}`);
        setTimeout(async () => {
          await relayConnect().catch(e => {
            console.log(e.message)
          });
        }, 0);
      },
    })
  }
  await relayConnect().catch(e => {
    console.log(e.message)
  });
  keepAlive(lndConfig);
};
module.exports = {
  onSubevent
};
