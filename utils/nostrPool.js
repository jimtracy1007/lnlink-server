
// const NostrTools = require('../lib/nostr-tools/index');
const { SimplePool, nip19, nip04, getPublicKey, useWebSocketImplementation, finalizeEvent } = require('nostr-tools')
useWebSocketImplementation(require('ws'))
const dayjs = require("dayjs");
//const { nip19, nip04, getEventHash, getPublicKey, getSignature } = require("nostr-tools")
const pool = new SimplePool({ getTimeout: 20 * 1000 })

let relays = ['wss://dev-relay.nostrassets.com', ' wss://relay.damus.io', 'wss://nos.lol', 'wss://relay.snort.social']

const getWillSendEvent = async ({ message, kind = 4, targetPubkey, privateKey, tags }) => {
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
async function execQueryNostrByCommand({ command, sendToNostrAddress, robotPrivatekey }) {
    const decodeSendTo = nip19.decode(sendToNostrAddress).data
    const receiver = getPublicKey(robotPrivatekey);
    let result = null
    const kind = 4
    const tags = [
        ["p", decodeSendTo],
        ["r", "json"]
    ]
    const willSendEvent = await getWillSendEvent({
        message: command,
        kind: kind,
        targetPubkey: decodeSendTo,
        privateKey: robotPrivatekey,
        tags: tags,
    });
    const filter = {
        kinds: [kind],
        since: dayjs().unix(),
        '#e': [willSendEvent.id],
        '#p': [receiver]
    }
    await Promise.any(pool.publish(relays, willSendEvent));

    const event = await pool.get(relays, filter);
    if (!event) {
        console.log('time out')
        return { code: 400, data: 'timeout', message: 'timeout' }
    }
    const content = event.content;

    const decryptContent = await nip04.decrypt(robotPrivatekey, decodeSendTo, content)
    if (decryptContent) {
        result = JSON.parse(decryptContent)
        return result;
    }
}
async function execSendMessage({ message, sendToNostrAddress, robotPrivatekey, kind = 4 }) {

    const tags = sendToNostrAddress ? [
        ["p", sendToNostrAddress],
    ] : []
    const willSendEvent = await getWillSendEvent({
        message: message,
        kind: kind,
        targetPubkey: sendToNostrAddress,
        privateKey: robotPrivatekey,
        tags: tags,
    });
    const publishPromises = pool.publish(relays, willSendEvent);
    await Promise.any(publishPromises).catch((e) => {
        console.log(e.message);
    });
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

//TODO SET ROBOT NICK
/* 
  return pubs
*/
const publish = (newEvent) => {
    return pool.publish(relays, newEvent)
}
module.exports = {
    relays,
    pool,
    publish,
    execQueryNostrByCommand,
    execSendMessage,
    setProfile
}

