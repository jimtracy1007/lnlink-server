const fs = require("fs");
const {
  getConfigFilePath,
  sleep,
  decyptWrapperSK,
} = require("../../utils/index.js");
const { nip19, nip04, getPublicKey } = require("nostr-tools");
const {
  relays,
  execSendMessage,
  execSendMessageAndReturn,
  pool,
  monitorRelays,
} = require("../../utils/nostrPool.js");
const dayjs = require("dayjs");
const { lndMethodMap } = require("./lndMapService.js");
const {
  getNWCList,
  insertEvent,
  getUnReplayEvents,
  updateEvent,
  getLnlinkUser,
} = require("../db/lndSqliteService.js");
const nwcMethodMap = require("./nwcMapService.js");
const {
  NWC_PERMISSIONS,
  EVENT_HANDLE_STATUS,
  NWC_ACCOUNT_TYPE,
  SATS_ID,
} = require("../../constants/index.js");
const { getLNDConfigJson } = require("../common/index.js");
const { executeWithRetry } = require("../../utils/executeWithRetry.js");
const { getFlashAccountRegiter } = require("../../utils/lnlink.js");
const Logger = require("../../log4js.js");
const { authValid } = require("../api/nwcService.js");
const logger = new Logger("default");
const { getReadOnlyAccountSk } = require("./lndService.js");
// const pool = new SimplePool({ getTimeout: 20 * 1000 })
const getReplyByMessage = async (message, subFrom, eventId) => {
  const methodMap = lndMethodMap();
  const lnlinkUser = await getLnlinkUser({
    pubkey: subFrom,
    include_expired: true,
  });
  if (message === "show command list") {
    const allCommandList = Object.keys(methodMap).map((item) => `lnd ${item}`);
    return `command list: ${allCommandList.join(",")}`;
  }
  const reg = /^lnd\s[a-zA-Z]+(\s--\w+\s+\S+)*/;
  if (!reg.test(message)) {
    return "command format error, Example: lnd getinfo or lnd getinfo --parmasA paramsAalue";
  }
  const messageArr = message.replace(/\s+/g, " ").split(" ");
  const methodName = messageArr[1];
  if (!methodMap[methodName]) {
    return "no command";
  }
  const readOnlyAccount = getPublicKey(getReadOnlyAccountSk());

  const paramsObj = messageArr.slice(2).reduce((acc, cur, index, arr) => {
    if (index % 2 === 0) {
      let value = arr[index + 1];
      if (value === "false") {
        value = false;
      }
      if (value === "true") {
        value = true;
      } else if (!Number.isNaN(Number(value)) && value !== SATS_ID) {
        value = Number(value);
      } else if (value.includes("[") && value.includes("]")) {
        try {
          value = JSON.parse(value);
        } catch (e) {
          logger.warn(`Params ${value} error: ${e.message}`);
        }
      }
      acc[arr[index].replace("--", "")] = value;
    }
    return acc;
  }, {});

  let willExecMethod = null;
  try {
    willExecMethod = await methodMap[methodName]();
  } catch (e) {
    return e.message;
  }

  if (!willExecMethod) {
    return "no command";
  }
  if (subFrom === readOnlyAccount) {
    if (!willExecMethod.readonly) {
      return "no permission";
    }
  }
  if (willExecMethod.argNames.length > 0 && !Object.keys(paramsObj).length) {
    const argNames = willExecMethod.argNames;
    const argStr = argNames.reduce((acc, cur) => {
      return `${acc} --${cur} ${cur}Value`;
    }, "");
    return `Missing parameters, Example: ${methodName} ${argStr}`;
  }
  let error = null;
  const callParams = { ...paramsObj, event_id: eventId, lnlinkUser };
  const callRet = await willExecMethod.method(callParams).catch((e) => {
    console.error("❌ ~ getGRPCMessage ~ e.message:", e.message);
    error = e.message;
  });
  if (error) {
    return JSON.stringify({ code: 500, data: null, msg: error });
  }
  return JSON.stringify({ code: 0, data: callRet, msg: "success" }, null, 2);
};

const sendInfo = async (sk) => {
  await execSendMessage({
    message: NWC_PERMISSIONS.join(" "),
    kind: 13194,
    robotPrivatekey: sk,
  });
};
const sendSocailCodeToOfficial = async (code) => {
  const lndConfig = getLNDConfigJson();
  const npubAddress = lndConfig?.nodeAddr;
  const action = "follow1,follow2";
  const ret = await authValid({ npubAddress, code, action });
  console.log("🚀 -------> sendSocailCodeToOfficial ~ ret:", ret?.data);
  return ret?.data;
};
const combinNWCErr = (method, code, msg) => {
  return {
    result_type: method,
    error: {
      code: code,
      message: msg,
    },
    result: null,
  };
};

const preCallAuth = async (methodName, code, subFrom, social_args_id) => {
  let authValid = true;
  let ret = null;
  const lnlinkUser = await getLnlinkUser({
    pubkey: subFrom,
    include_expired: true,
  });
  if (!lnlinkUser) {
    authValid = false;
    ret = combinNWCErr(methodName, "RESTRICTED", "Account not available");
  }

  const { account_type, social_id, permissions } = lnlinkUser;
  console.log(`User ${subFrom} accountType ${account_type} call ${methodName}`);
  if (
    account_type === NWC_ACCOUNT_TYPE.NORMAL ||
    account_type === NWC_ACCOUNT_TYPE.FLASH ||
    account_type === NWC_ACCOUNT_TYPE.FLASH_REGISTER
  ) {
    const jsonPermissions = JSON.parse(permissions);
    if (!jsonPermissions.includes(methodName)) {
      authValid = false;
      ret = combinNWCErr(methodName, "RESTRICTED", "No permission");
    }
    if (["make_invoice", "pay_invoice"].includes(methodName)) {
      if (lnlinkUser.status === 0) {
        authValid = false;
        ret = combinNWCErr(methodName, "RESTRICTED", "Account not active");
      }
      if (lnlinkUser.expire_time < dayjs().unix()) {
        authValid = false;
        ret = combinNWCErr(methodName, "RESTRICTED", "Account expired");
      }
    }

    if (
      (account_type === NWC_ACCOUNT_TYPE.FLASH ||
        account_type === NWC_ACCOUNT_TYPE.FLASH_REGISTER) &&
      ["make_invoice", "pay_invoice", "buy_flash_account"].includes(methodName)
    ) {
      const authRet = await sendSocailCodeToOfficial(code).catch((e) => {
        console.log(
          `🚀 ~ preCallAuth ~ sendSocailCodeToOfficial error:`,
          e.message
        );
        authValid = false;
        ret = combinNWCErr(
          methodName,
          "RESTRICTED",
          "Social valid internal error"
        );
      });

      if (authRet?.code !== 0) {
        authValid = false;
        ret = combinNWCErr(methodName, "RESTRICTED", "Social code error");
      } else {
        const data = JSON.parse(authRet.data);
        const id = data?.User.username;
        if (social_args_id) {
          if (id?.toLowerCase() !== social_args_id?.toLowerCase()) {
            authValid = false;
            ret = combinNWCErr(
              methodName,
              "RESTRICTED",
              "Social id don't match"
            );
          }
        } else {
          if (id?.toLowerCase() !== lnlinkUser.social_id?.toLowerCase()) {
            authValid = false;
            ret = combinNWCErr(
              methodName,
              "RESTRICTED",
              "Social id don't match"
            );
          }
        }
      }
    }
  }

  return { ret, authValid, lnlinkUser };
};
const parseEvent = async (event, sk) => {
  try {
    const content = event.content;
    const subFrom = event.from;
    const lndConfig = getLNDConfigJson();
    // update event status
    const updateRet = await updateEvent(event.id, {
      status: EVENT_HANDLE_STATUS.REPLAYING,
    });
    if (updateRet < 1) {
      throw new Error(
        `update event to ${EVENT_HANDLE_STATUS.REPLAYING} status error`
      );
    }
    let decryptContent = await nip04.decrypt(sk, subFrom, content);

    if (event.kind === 23194) {
      const objDecrypt = JSON.parse(decryptContent);
      const { method, params } = objDecrypt;
      if (!method) {
        throw new Error("error decryptContent");
      }
      const nwcMethodList = nwcMethodMap();
      let ret = null;
      if (!nwcMethodList[method]) {
        ret = combinNWCErr(method, "NOT_IMPLEMENTED", "Method not supported");
      } else {
        const {
          ret: preCallRet,
          authValid,
          lnlinkUser,
        } = await preCallAuth(method, params?.code, subFrom, params?.social_id);
        ret = preCallRet;
        if (authValid) {
          const combinParams = {
            ...params,
            event_id: event.eventId,
            lnlinkUser: lnlinkUser,
          };
          let tempMethod = method;
          if (lnlinkUser.asset_id === SATS_ID) {
            tempMethod = method;
          } else {
            switch (method) {
              case "get_balance":
                tempMethod = "get_taproot_balance";
                break;
              case "make_invoice":
                tempMethod = "make_taproot_invoice";
                break;
              case "pay_invoice":
                tempMethod = "pay_taproot_invoice";
                break;
            }
          }
          ret = await nwcMethodList[tempMethod](combinParams);
          //console.log(`🚀 ~ exec ${tempMethod}:`, "success");
        }
      }

      const replayEvent = await execSendMessage({
        message: JSON.stringify(ret),
        sendToNostrAddress: subFrom,
        robotPrivatekey: sk,
        replayEventId: event.eventId,
        kind: 23195,
      });
      const updateRetSuc = await updateEvent(event.id, {
        status: EVENT_HANDLE_STATUS.SUCCESS,
        replayEventId: replayEvent.id,
      });

      if (updateRetSuc < 1) {
        throw new Error("update event status error");
      }
    } else if (event.kind === 4) {
      const tags = JSON.parse(event.tags);
      const replayProxyAddr = tags?.find((item) => item?.[0] === "a")?.[1];
      const subFrom = event.from;
      if (subFrom !== nip19.decode(lndConfig.owner)?.data) {
        throw new Error("You are not allowed to use this service.");
      }
      const replayTo = replayProxyAddr ? replayProxyAddr : subFrom;
      const content = decryptContent;
      const retMsg = await getReplyByMessage(content, subFrom, event.eventId);
      if (retMsg) {
        const replayEvent = await execSendMessage({
          message: retMsg,
          sendToNostrAddress: replayTo,
          robotPrivatekey: sk,
          replayEventId: event.eventId,
        });
        const updateRetSuc = await updateEvent(event.id, {
          status: EVENT_HANDLE_STATUS.SUCCESS,
          replayEventId: replayEvent.id,
        });
        if (updateRetSuc < 1) {
          throw new Error("update event status error");
        }
      }
    }

    return {
      result: true,
    };
  } catch (e) {
    console.log("❌ ListenerEvent::: ~ handleEvent ~ e.message:", e?.message);
    updateEvent(event.id, {
      status: EVENT_HANDLE_STATUS.ERROR,
      replayErr: e?.message,
    });
  }
};

async function processSingleEvent(event, sk) {
  try {
    await parseEvent(event, sk);
  } catch (e) {
    console.error("Error processing event:", e);
  }
}
const intervalParseEvent = async () => {
  try {
    const sk = getLNDConfigJson().wrappersk;
    while (true) {
      const unhandledEvents = await getUnReplayEvents(2);
      //console.log("🚀 ~ intervalParseEvent ~ unhandledEvents:", unhandledEvents)
      if (unhandledEvents.length > 0) {
        for (const event of unhandledEvents) {
          await sleep(300);
          processSingleEvent(event, sk).catch((e) =>
            console.error("Promise error in processSingleEvent:", e)
          );
        }
      } else {
        await sleep(500);
      }
    }
  } catch (e) {
    console.log("❌intervalParseEvent error", e.message);
    await sleep(1000);
    intervalParseEvent();
  }
};

const getWhitelistAddrs = async (owner) => {
  const nwcList = await getNWCList().catch((e) => {
    console.log("❌getNWCList error", e.message);
    return [];
  });
  const decodeOwner = nip19.decode(owner).data;
  const nwcPubkey = nwcList.map((item) => item.pubkey);
  const readOnlyAccountSk = getReadOnlyAccountSk();
  const readOnlyAccount = getPublicKey(readOnlyAccountSk);
  const flashResiter = getFlashAccountRegiter().pk;
  return [...nwcPubkey, decodeOwner, readOnlyAccount, flashResiter];
};

const intervalPing = async () => {
  try {
    const lndConfig = getLNDConfigJson();
    const sk = lndConfig.wrappersk;
    const to = nip19.decode(lndConfig.nodeAddr).data;
    await execSendMessage({
      message: "ping",
      kind: 24133,
      robotPrivatekey: sk,
      sendToNostrAddress: to,
    });
  } catch (e) {
    console.log("❌intervalPing error", e.message);
  }
};

const listenerEvent = async () => {
  const { lndConfigFilePath } = getConfigFilePath();
  console.log("Start listener wrapper nostr event...");
  if (!fs.existsSync(lndConfigFilePath)) {
    console.log(
      `Listener wrapper nostr event fail,${lndConfigFilePath} not found`
    );
    console.log(`
          click 'http://127.0.0.1:${process.env.PORT}' to init wallet if you have not init wallet.
        `);
    return;
  }
  const lndConfig = getLNDConfigJson();
  await sendInfo(lndConfig.wrappersk).catch((e) => {
    console.log("❌sendInfo error", e.message);
  });
  const p = nip19.decode(lndConfig.nodeAddr).data;
  const filters = [
    {
      kinds: [4, 23194, 24133],
      since: dayjs().unix(),
      "#p": [p],
    },
  ];

  let currentSubscription;
  const relayConnect = async () => {
    const eventHandler = async (event) => {
      if (event.kind === 4 || event.kind === 23194) {
        let subFromArr = await getWhitelistAddrs(lndConfig.owner);
        if (subFromArr.includes(event.pubkey)) {
          const ret = await insertEvent(event).catch((e) => {
            console.error(`❌insertEvent ${event.id} error`, e.message);
          });
          console.log(
            `🚀 ~ onevent:${event.id} ~store ${ret > 0 ? "success" : "failed"}:`
          );
        }
      }
    };
    if (currentSubscription) {
      currentSubscription.unsub();
      currentSubscription.off("event", eventHandler);
    }

    currentSubscription = pool.sub(
      [...relays],
      [
        {
          kinds: [4, 23194, 24133],
          since: dayjs().unix(),
          "#p": [p],
        },
      ]
    );

    currentSubscription.on("event", eventHandler);
  };
  await relayConnect().catch((e) => {
    console.log("relayConnect error", e.message);
  });
  monitorRelays(pool, relays, relayConnect);
  executeWithRetry(intervalPing, [], "intervalPing", 1, 40 * 1000, logger);
  intervalParseEvent();
};

module.exports = {
  listenerEvent,
};
