const ws = require('ws');
const { nip04, finishEvent: finalizeEvent, SimplePool, Relay, getPublicKey, nip19 } = require('nostr-tools')
// const SimplePool = require('./customePool.js')
// const { useWebSocketImplementation } = require('nostr-tools/pool')
// useWebSocketImplementation(ws)
global.WebSocket = ws;
const dayjs = require("dayjs");
const { sleep } = require('.');
const pool = new SimplePool({ getTimeout: 20 * 1000 })

let relays = [process.env.NOSTR_RELAY_URI]



const buildEvent = async ({ message, kind = 4, targetPubkey, privateKey, tags }) => {
    if (!message) {
        throw new Error("No message provided.");
    }
    let ciphertext = "";
    if (kind === 4 && targetPubkey || kind === 23195 || kind === 24133) {
        ciphertext = await nip04.encrypt(privateKey, targetPubkey, message);
    } else {
        ciphertext = message;
    }
    const created_at = dayjs().unix();
    let event = {
        content: ciphertext,
        kind: kind,
        tags: tags,
        created_at: created_at,
    };

    return finalizeEvent(event, privateKey);
}
async function execSendMessage({ message, sendToNostrAddress, robotPrivatekey, kind = 4, replayEventId }) {
    const tags = sendToNostrAddress ? [
        ["p", sendToNostrAddress],
    ] : []
    if (replayEventId) {
        tags.push(["e", replayEventId])
    }
    const event = await buildEvent({
        message: message,
        kind: kind,
        targetPubkey: sendToNostrAddress,
        privateKey: robotPrivatekey,
        tags: tags,
    });
    await Promise.any(pool.publish(relays, event))
    return event;
}

const queryRelaySync = (relay, filter, timeout = 5500) => {
    return new Promise((resolve, reject) => {
        let sub;
        let timeoutId;
        sub = relay.subscribe([filter], {
            onevent(event) {
                clearTimeout(timeoutId);
                sub.close();
                relay.openSubs.clear();
                relay.openEventPublishes.clear();
                relay.openCountRequests.clear();
                sub = null;
                resolve(event);
            },
            oneose() {
                sub?.close();
                timeoutId = setTimeout(() => {

                    clearTimeout(timeoutId);
                    reject(new Error('timeout'));
                }, timeout);

            },
        });

    });
};

async function execSendMessageAndReturn({ message, from, sendToNostrAddress, robotPrivatekey, kind = 4 }) {

    const tags = sendToNostrAddress ? [
        ["p", sendToNostrAddress],
        ["r", "json"]
    ] : []
    const event = await buildEvent({
        message: message,
        kind: kind,
        targetPubkey: sendToNostrAddress,
        privateKey: robotPrivatekey,
        tags: tags,
    });


    await Promise.any(pool.publish(relays, event))

    const p = getPublicKey(robotPrivatekey);

    const filter = {
        since: event.created_at - 50,
        kinds: [4],
        '#e': [event.id],
        '#p': [p]
    };

    const retEvent = await pool.get(relays, filter, { maxWait: 5000 }).catch((e) => {
        console.log('e.message---->', e.message)
        return null;
    });

    if (!retEvent) {
        return null;
    }
    const content = retEvent.content;

    const decryptContent = await nip04.decrypt(robotPrivatekey, sendToNostrAddress, content).catch(e => {
        console.error('decryptContent error', e.message)
    });

    if (decryptContent) {
        try {
            result = JSON.parse(decryptContent);
        } catch (error) {
            console.log("🚀 ~ execSendMessageAndReturn ~ error:", error)
            return null
        }
        return result;
    }
}

async function setProfile({ name, wrappersk }) {
    await execSendMessage({
        message: JSON.stringify({
            name: name,
            // picture: 'https://image.nostr.build/b7625112f6c55f096f79eb23faa21e5c10d5e0c3dc63d9fc91f821186a7a029e.png',
        }),
        kind: 0,
        robotPrivatekey: wrappersk,
    })

}

const publish = (newEvent) => {
    return pool.publish(relays, newEvent)
}


function normalizeURL(url) {
    let p = new URL(url)
    p.pathname = p.pathname.replace(/\/+/g, '/')
    if (p.pathname.endsWith('/')) p.pathname = p.pathname.slice(0, -1)
    if ((p.port === '80' && p.protocol === 'ws:') || (p.port === '443' && p.protocol === 'wss:')) p.port = ''
    p.searchParams.sort()
    p.hash = ''
    return p.toString()
}
async function monitorRelays(pool, relays, relayConnect) {
    while (true) {
        for (const url of relays) {
            const relay = pool._conn[normalizeURL(url)];
            if (!relay || relay.status !== WebSocket.OPEN) {
                console.log(`Relay ${url} disconnected, reconnecting...`);
                try {
                    await pool.ensureRelay(url);
                    console.log(`Reconnected to relay ${url}`);
                    await relayConnect();
                } catch (error) {
                    console.error(`Failed to reconnect to relay ${url}`, error);
                }
            }
        }
        await new Promise(resolve => setTimeout(resolve, 5000));
    }
}

module.exports = {
    relays,
    pool,
    publish,
    execSendMessage,
    execSendMessageAndReturn,
    setProfile,
    monitorRelays
}

