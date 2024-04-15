
const { SimplePool, nip04, useWebSocketImplementation, finalizeEvent } = require('nostr-tools')
useWebSocketImplementation(require('ws'))
const dayjs = require("dayjs");
const pool = new SimplePool({ getTimeout: 20 * 1000 })
let relays = ['wss://dev-relay.nostrassets.com']

// 构建event

const buildEvent = async ({ message, kind = 4, targetPubkey, privateKey, tags }) => {
    if (!message) {
        throw new Error("No message provided.");
    }
    let ciphertext = "";
    if (kind === 4 && targetPubkey) {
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
    await Promise.any(publishPromises)
    return event
}


async function execSendMessageAndWait({ message, sendToNostrAddress, robotPrivatekey, kind = 4, replayEventId }) {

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
    await Promise.any(publishPromises)
    return event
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
    setProfile
}

