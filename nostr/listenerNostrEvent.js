const { getLNDConfigJson } = require("@business/common/index.js")
const {
  getNWCList,
  insertEvent,
  getUnReplayEvents,
  updateEvent,
  getLnlinkUser,
} = require("@business/service/dbService.js")
const lndProxy = require("@business/service/proxy/lndProxy.js")
const nwcProxy = require("@business/service/proxy/nwcProxy.js")

const rgbProxy = require("@business/service/proxy/rgbProxy.js")
const { executeWithRetry } = require("@business/utils/executeWithRetry.js")
const {
  sleep,
} = require("@business/utils/index.js")
const { getFlashAccountRegiter } = require("@business/utils/lnlink.js")
const Logger = require("@business/utils/log4js.js")
const dayjs = require("dayjs")
const {
  nip19,
  nip04,
  getPublicKey,
} = require("nostr-tools")
const {
  NWC_PERMISSIONS,
  EVENT_HANDLE_STATUS,
  ACCOUNT_TYPE,
  SATS_ID,
} = require("../constants/index.js")
const {
  relays,
  execSendMessage,
  pool,
  monitorRelays,
} = require("./nostrPool.js")

const logger = new Logger("lnd")
const { getConfig } = require("@business/common/getConfig.js")

const { getReadOnlyAccountSk } = require("@business/service/lndService.js")

const { verifyMessage } = require("ethers")

async function parseAndExecute(message, subFrom, eventId) {
  try {
    const lndProxies = lndProxy()
    const rgbProxies = rgbProxy()
    const readOnlyAccount = getPublicKey(getReadOnlyAccountSk())
    const lnlinkUser = await getLnlinkUser({
      pubkey: subFrom,
      include_expired: true,
    })
    let obj
    try {
      obj = JSON.parse(message)
    }
    // eslint-disable-next-line unused-imports/no-unused-vars
    catch (e) {
      return JSON.stringify({
        code: 400,
        data: null,
        msg: "Invalid JSON format",
      })
    }

    if (!obj.method) {
      return JSON.stringify({
        code: 400,
        data: null,
        msg: "Missing method parameter",
      })
    }

    const {
      method,
      params,
      node_type = "lnd",
    } = obj
    logger.info(`parseAndExecute method: ${method} params: ${JSON.stringify(params)} node_type: ${node_type},from: ${nip19.npubEncode(subFrom)}`)
    const callParams = {
      ...params,
      event_id: eventId,
      lnlinkUser,
    }

    let proxy = null
    if (node_type === "lnd") {
      if (!lndProxies[method]) {
        return JSON.stringify({
          code: 404,
          data: null,
          msg: `Method '${method}' not supported`,
        })
      }
      proxy = await lndProxies[method]()
    }
    else if (node_type === "rgb") {
      proxy = await rgbProxies[method]()
    }

    if (subFrom === readOnlyAccount && !proxy.readonly) {
      return JSON.stringify({
        code: 403,
        data: null,
        msg: "Read-only account cannot execute this method",
      })
    }

    const ret = await proxy.method(callParams)
    // console.log("🚀 ~ parseAndExecute ~ ret--->:", ret)
    return JSON.stringify({
      code: 0,
      data: ret,
      msg: "success",
    })
  }
  catch (e) {
    const code = e.code || 500
    return JSON.stringify({
      code,
      data: null,
      msg: e.message,
    })
  }
}

async function sendInfo(sk) {
  await execSendMessage({
    message: NWC_PERMISSIONS.join(" "),
    kind: 13194,
    robotPrivatekey: sk,
  })
}

function combinNWCErr(method, code, msg) {
  return {
    result_type: method,
    error: {
      code,
      message: msg,
    },
    result: null,
  }
}

async function preCallAuth(methodName, code, subFrom, social_args_id) {
  let authValid = true
  let ret = null
  const lnlinkUser = await getLnlinkUser({
    pubkey: subFrom,
    include_expired: true,
  })

  if (!lnlinkUser) {
    authValid = false
    ret = combinNWCErr(methodName, "RESTRICTED", "Account not available")
  }

  const {
    account_type,
    social_id,
    permissions,
  } = lnlinkUser

  logger.info(`Nostr preCallAuth User ${subFrom} accountType ${account_type} social_id ${social_id} call ${methodName}`)
  if (
    account_type === ACCOUNT_TYPE.NWC
    || account_type === ACCOUNT_TYPE.FLASH
    || account_type === ACCOUNT_TYPE.FLASH_REGISTER
  ) {
    const jsonPermissions = JSON.parse(permissions)

    if (!jsonPermissions.includes(methodName)) {
      authValid = false
      ret = combinNWCErr(methodName, "RESTRICTED", "No permission")
    }
    if (["make_invoice", "pay_invoice"].includes(methodName)) {
      if (lnlinkUser.status === 0) {
        authValid = false
        ret = combinNWCErr(methodName, "RESTRICTED", "Account not active")
      }
      if (lnlinkUser.expire_time < dayjs().unix()) {
        authValid = false
        ret = combinNWCErr(methodName, "RESTRICTED", "Account expired")
      }
    }

    if (
      (account_type === ACCOUNT_TYPE.FLASH
        || account_type === ACCOUNT_TYPE.FLASH_REGISTER)
      && [
        "make_invoice",
        "pay_invoice",
        "buy_flash_account",
        "create_flash_account",
      ].includes(methodName)
    ) {
      if (methodName === "buy_flash_account") {
        if (social_args_id && code) {
          const recoveredAddress = verifyMessage(social_args_id, code)
          if (recoveredAddress.toLowerCase() !== social_args_id?.toLowerCase()) {
            authValid = false
            ret = combinNWCErr(methodName, "RESTRICTED", "Social id don't match")
          }
        }
      }
      else {
        const recoveredAddress = verifyMessage(social_args_id, code)
        if (recoveredAddress.toLowerCase() !== social_id?.toLowerCase()) {
          authValid = false
          ret = combinNWCErr(methodName, "RESTRICTED", "Social id don't match")
        }
      }
    }
  }

  return {
    ret,
    authValid,
    lnlinkUser,
  }
}

async function parseEvent(event, sk) {
  try {
    const content = event.content
    const subFrom = event.from

    // update event status
    const updateRet = await updateEvent(event.id, {
      status: EVENT_HANDLE_STATUS.REPLAYING,
    })
    if (updateRet < 1) {
      throw new Error(
        `update event to ${EVENT_HANDLE_STATUS.REPLAYING} status error`,
      )
    }
    const decryptContent = await nip04.decrypt(sk, subFrom, content)
    console.log("🚀 ~ parseEvent ~ decryptContent:", decryptContent?.method, nip19.npubEncode(subFrom), sk)

    if (event.kind === 23194) {
      const objDecrypt = JSON.parse(decryptContent)
      const { method, params } = objDecrypt
      if (!method) {
        throw new Error("error decryptContent")
      }
      const nwcProxies = nwcProxy()
      let ret = null
      if (!nwcProxies[method]) {
        ret = combinNWCErr(method, "NOT_IMPLEMENTED", "Method not supported")
      }
      else {
        const {
          ret: preCallRet,
          authValid,
          lnlinkUser,
        } = await preCallAuth(method, params?.code, subFrom, params?.social_id)
        ret = preCallRet
        if (authValid) {
          const combinParams = {
            ...params,
            event_id: event.eventId,
            lnlinkUser,
          }
          let tempMethod = method
          if (lnlinkUser.asset_id === SATS_ID) {
            tempMethod = method
          }
          else {
            switch (method) {
              case "get_balance":
                tempMethod = "get_taproot_balance"
                break
              case "make_invoice":
                tempMethod = "make_taproot_invoice"
                break
              case "pay_invoice":
                tempMethod = "pay_taproot_invoice"
                break
            }
          }
          ret = await nwcProxies[tempMethod](combinParams)
        }
      }

      const replayEvent = await execSendMessage({
        message: JSON.stringify(ret),
        sendToNostrAddress: subFrom,
        robotPrivatekey: sk,
        replayEventId: event.eventId,
        kind: 23195,
      })
      const updateRetSuc = await updateEvent(event.id, {
        status: EVENT_HANDLE_STATUS.SUCCESS,
        replayEventId: replayEvent.id,
      })

      if (updateRetSuc < 1) {
        throw new Error("update event status error")
      }
    }
    else if (event.kind === 4) {
      const tags = JSON.parse(event.tags)
      const replayProxyAddr = tags?.find(item => item?.[0] === "a")?.[1]
      const replayTo = replayProxyAddr || subFrom
      const content = decryptContent
      const retMsg = await parseAndExecute(content, subFrom, event.eventId)
      if (retMsg) {
        const replayEvent = await execSendMessage({
          message: retMsg,
          sendToNostrAddress: replayTo,
          robotPrivatekey: sk,
          replayEventId: event.eventId,
        })
        const updateRetSuc = await updateEvent(event.id, {
          status: EVENT_HANDLE_STATUS.SUCCESS,
          replayEventId: replayEvent.id,
        })
        if (updateRetSuc < 1) {
          throw new Error("update event status error")
        }
      }
    }

    return {
      result: true,
    }
  }
  catch (e) {
    logger.error(`parseEvent error : ${e.message}`)
    updateEvent(event.id, {
      status: EVENT_HANDLE_STATUS.ERROR,
      replayErr: e?.message,
    })
  }
}

async function processSingleEvent(event, sk) {
  try {
    await parseEvent(event, sk)
    return true
  }
  catch (e) {
    logger.error(`Error processing event: ${e.message}`)
    await updateEvent(event.id, {
      status: EVENT_HANDLE_STATUS.ERROR,
      replayErr: e.message,
    }).catch(err => logger.error(`Failed to update event status: ${err.message}`))
    return false
  }
}

async function intervalParseEvent(stopSignal = { stop: false }) {
  let consecutiveErrors = 0
  const MAX_CONSECUTIVE_ERRORS = 5
  const ERROR_BACKOFF_TIME = 5000

  try {
    const sk = getLNDConfigJson().wrappersk
    while (!stopSignal.stop) {
      try {
        const unhandledEvents = await getUnReplayEvents(2)
        if (unhandledEvents.length > 0) {
          for (const event of unhandledEvents) {
            if (stopSignal.stop)
              break

            try {
              await Promise.race([
                processSingleEvent(event, sk),
                new Promise((_, reject) =>
                  setTimeout(() => reject(new Error("Event processing timeout")), 60 * 1000),
                ),
              ]).catch((e) => {
                logger.error(`Nostr intervalParseEvent: error in processSingleEvent: ${e.message}`)
                return updateEvent(event.id, {
                  status: EVENT_HANDLE_STATUS.ERROR,
                  replayErr: e.message,
                })
              })

              consecutiveErrors = 0 // Reset error counter on successful processing
            }
            catch (eventError) {
              logger.error(`Failed to process event ${event.id}: ${eventError.message}`)
              consecutiveErrors++

              if (consecutiveErrors >= MAX_CONSECUTIVE_ERRORS) {
                logger.error(`Too many consecutive errors (${consecutiveErrors}), backing off for ${ERROR_BACKOFF_TIME}ms`)
                await sleep(ERROR_BACKOFF_TIME)
                consecutiveErrors = 0 // Reset after backoff
              }
            }

            await sleep(300)
          }
        }
        else {
          await sleep(500)
        }
      }
      catch (loopError) {
        logger.error(`Error in event processing loop: ${loopError.message}`)
        consecutiveErrors++
        await sleep(1000)
      }
    }
  }
  catch (e) {
    logger.error(`Nostr intervalParseEvent fatal error: ${e.message}`)
    await sleep(3000)
    // Instead of recursion, restart only if not intentionally stopped
    if (!stopSignal.stop) {
      intervalParseEvent(stopSignal)
    }
  }
}

async function getWhitelistAddrs(owner) {
  const nwcList = await getNWCList().catch((e) => {
    logger.error(`Nostr getWhitelistAddrs error: ${e.message}`)
    return []
  })
  const decodeOwner = nip19.decode(owner).data
  const nwcPubkey = nwcList.map(item => item.pubkey)
  const readOnlyAccountSk = getReadOnlyAccountSk()
  const readOnlyAccount = getPublicKey(readOnlyAccountSk)
  const flashResiter = getFlashAccountRegiter().pk
  return [...nwcPubkey, decodeOwner, readOnlyAccount, flashResiter]
}

async function intervalPing() {
  try {
    const lndConfig = getLNDConfigJson()
    const sk = lndConfig.wrappersk
    const to = nip19.decode(lndConfig.nodeAddr).data
    await execSendMessage({
      message: "ping",
      kind: 24133,
      robotPrivatekey: sk,
      sendToNostrAddress: to,
    })
  }
  catch (e) {
    logger.error(`Nostr intervalPing error: ${e.message}`)
  }
}
let currentSubscription
let reconnectAttempts = 0
const MAX_RECONNECT_ATTEMPTS = 10
const RECONNECT_DELAY_BASE = 2000 // 基础重连延迟，单位毫秒

async function listenerNostrEvent() {
  const lndConfig = getLNDConfigJson()
  logger.info("listenerNostrEvent start")
  const {
    LINK_READY,
    LINK_HTTP_PORT,
    LINK_LNFI_NODE_SITE_URL,
    LINK_OWNER,
    LINK_NODE_ADDR,
  } = getConfig()
  if (!LINK_READY) {
    logger.info(`
          Nostr listenerNostrEvent: click 'http://127.0.0.1:${LINK_HTTP_PORT}' to init wallet owner.
        `)
    return
  }
  if (!lndConfig.isWalletInitialized) {
    logger.info(`
      Nostr listenerNostrEvent: click ${LINK_LNFI_NODE_SITE_URL.replace(/\/#\/|\/#|\/$/, "")}/#/?owner=${LINK_OWNER}&npub=${LINK_NODE_ADDR} to init wallet.
    `)
  }

  await sendInfo(lndConfig.wrappersk).catch((e) => {
    logger.error(`Nostr listenerNostrEvent->sendInfo error: ${e.message}`)
  })
  const p = nip19.decode(lndConfig.nodeAddr).data

  let relayConnect

  const handleReconnect = async () => {
    reconnectAttempts++
    const delay = Math.min(RECONNECT_DELAY_BASE * 2 ** reconnectAttempts, 60000)

    logger.info(`Scheduling reconnect attempt ${reconnectAttempts} in ${delay}ms`)

    if (reconnectAttempts <= MAX_RECONNECT_ATTEMPTS) {
      await sleep(delay)
      await relayConnect().catch((e) => {
        logger.error(`Reconnect attempt ${reconnectAttempts} failed: ${e.message}`)
      })
    }
    else {
      logger.error(`Exceeded maximum reconnect attempts (${MAX_RECONNECT_ATTEMPTS}). Manual restart required.`)
    }
  }

  relayConnect = async () => {
    try {
      logger.info(`Attempting to connect to relays: ${relays.join(", ")}`)

      const eventHandler = async (event) => {
        try {
          if (event.kind === 4 || event.kind === 23194) {
            const subFromArr = await getWhitelistAddrs(lndConfig.owner)
            if (subFromArr.includes(event.pubkey)) {
              const ret = await insertEvent(event).catch((e) => {
                logger.error(`Nostr eventHandler ${event.id} error: ${e.message}`)
              })
              logger.info(
                `Nostr relayConnect- onevent:${event.id} ~store ${ret > 0 ? "success" : "failed"}`,
              )
            }
            else {
              const tags = event.tags
              const replayProxyAddr = tags?.find(item => item?.[0] === "a")?.[1]
              const replayTo = replayProxyAddr || event.pubkey
              await execSendMessage({
                message: JSON.stringify({
                  code: 403,
                  data: null,
                  msg: "You are not allowed to use this service.",
                }),
                sendToNostrAddress: replayTo,
                robotPrivatekey: lndConfig.wrappersk,
                replayEventId: event.id,
              })
              logger.debug(`Received event from non-whitelisted pubkey: ${event.pubkey}`)
            }
          }
        }
        catch (handlerError) {
          logger.error(`Error in event handler: ${handlerError.message}`)
        }
      }

      if (currentSubscription) {
        try {
          currentSubscription.unsub()
          currentSubscription.off("event", eventHandler)
          logger.info("Cleaned up previous subscription")
        }
        catch (cleanupError) {
          logger.warn(`Error cleaning up previous subscription: ${cleanupError.message}`)
        }
      }

      await Promise.all(relays.map(relay => pool.ensureRelay(relay)))

      currentSubscription = pool.sub(
        [...relays],
        [
          {
            "kinds": [4, 23194, 24133],
            "since": dayjs().unix() - 60,
            "#p": [p],
          },
        ],
      )

      currentSubscription.on("event", eventHandler)

      currentSubscription.on("eose", () => {
        logger.info("End of stored events received, now listening for real-time events")
        reconnectAttempts = 0
      })

      currentSubscription.on("error", (err) => {
        logger.error(`Subscription error: ${err?.message || "Unknown error"}`)
        handleReconnect()
      })

      logger.info("Successfully set up new subscription")
    }
    catch (connectionError) {
      logger.error(`Failed to connect to relays: ${connectionError.message}`)
      handleReconnect()
    }
  }

  await relayConnect().catch((e) => {
    logger.error(`Nostr listenerNostrEvent->relayConnect error: ${e.message}`)
    handleReconnect()
  })

  const stopSignal = { stop: false }

  const monitorStopSignal = { stop: false }
  executeWithRetry(
    async () => {
      await monitorRelays(pool, relays, relayConnect, monitorStopSignal)
    },
    [],
    "monitorRelays",
    10 * 1000,
    logger,
  )

  executeWithRetry(intervalPing, [], "intervalPing", 20 * 1000, logger)

  intervalParseEvent(stopSignal)

  return {
    cleanup: () => {
      stopSignal.stop = true
      monitorStopSignal.stop = true
      if (currentSubscription) {
        try {
          currentSubscription.unsub()
          logger.info("Unsubscribed from Nostr events")
        }
        catch (err) {
          logger.warn(`Failed to unsubscribe: ${err.message}`)
        }
      }
    },
  }
}

module.exports = {
  listenerNostrEvent,
}
