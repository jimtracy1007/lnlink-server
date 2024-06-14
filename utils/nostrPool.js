const ws = require('ws');
const { SimplePool, nip04, finalizeEvent, useWebSocketImplementation } = require('nostr-tools')
useWebSocketImplementation(ws)
const dayjs = require("dayjs");
const { sleep } = require('.');
const pool = new SimplePool({ getTimeout: 20 * 1000 })
let relays = [process.env.NOSTR_RELAY_URI]


const buildEvent = async ({ message, kind = 4, targetPubkey, privateKey, tags }) => {
    if (!message) {
        throw new Error("No message provided.");
    }
    let ciphertext = "";
    if (kind === 4 && targetPubkey || kind === 23195) {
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
    const publishPromises = pool.publish(relays, event);
    const ret = await Promise.any(publishPromises)
    return event
}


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
    await sleep(1000)
    const filter = {
        kinds: [kind],
        since: event.created_at,
        '#p': [from],
        '#e': [event.id],
    };
    const retEvent = await pool.get(relays, filter).catch((e) => {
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
module.exports = {
    relays,
    pool,
    publish,
    execSendMessage,
    execSendMessageAndReturn,
    setProfile
}

