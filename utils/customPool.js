const ws = require('ws');
const { AbstractRelay, useWebSocketImplementation, AbstractSimplePool, verifyEvent, finalizeEvent, nip19 } = require('nostr-tools')
const { getLNDConfigJson } = require('../service/common/index.js')
useWebSocketImplementation(ws)
const Logger = require('../log4js.js')
const logger = new Logger('default')
function normalizeURL(url) {
    if (url.indexOf('://') === -1) url = 'wss://' + url
    let p = new URL(url)
    p.pathname = p.pathname.replace(/\/+/g, '/')
    if (p.pathname.endsWith('/')) p.pathname = p.pathname.slice(0, -1)
    if ((p.port === '80' && p.protocol === 'ws:') || (p.port === '443' && p.protocol === 'wss:')) p.port = ''
    p.searchParams.sort()
    p.hash = ''
    return p.toString()
}
class CustomRelay extends AbstractRelay {
    constructor(url, opts) {
        super(url, opts)
        this.pingInterval = null
        this.reconnectInterval = null
    }

    async connect() {
        if (this.ws && this.ws.readyState === ws.OPEN) {
            return
        }

        try {
            await super.connect()
            this.startPing()
            this.clearReconnect()
        } catch (err) {
            this.scheduleReconnect()
            throw err
        }
    }

    startPing() {
        if (this.pingInterval) clearInterval(this.pingInterval)
        const lndConfig = getLNDConfigJson()
        let event = {
            content: 'ping',
            kind: 1,
            tags: [],
            created_at: parseInt(new Date().getTime() / 1000),
        };
        const willSendEvent = finalizeEvent(event, lndConfig.wrappersk)
        //const to = nip19.decode(lndConfig.officialAddr).data
        this.pingInterval = setInterval(() => {
            if (this.ws && this.ws.readyState === ws.OPEN) {
                logger.info(`ping`);

                this.ws.send('["EVENT",' + JSON.stringify(willSendEvent) + ']')
            }
        }, 30 * 1000) // Ping every 30 seconds
    }

    clearPing() {
        if (this.pingInterval) {
            clearInterval(this.pingInterval)
            this.pingInterval = null
        }
    }

    scheduleReconnect() {
        if (this.reconnectInterval) return
        this.reconnectInterval = setInterval(() => {
            this.connect()
        }, 10000) // Try to reconnect every 10 seconds
    }

    clearReconnect() {
        if (this.reconnectInterval) {
            clearInterval(this.reconnectInterval)
            this.reconnectInterval = null
        }
    }

    close() {
        this.clearPing()
        this.clearReconnect()
        if (this.ws) {
            this.ws.close()
        }
        super.close()
    }

    // Override _onmessage to avoid memory leaks
    _onmessage(ev) {
        this.incomingMessageQueue.enqueue(ev.data)
        if (!this.queueRunning) {
            this.runQueue()
        }
    }
}

// Custom SimplePool using CustomRelay
class CustomSimplePool extends AbstractSimplePool {
    constructor() {
        super({ verifyEvent });
        this.activeSubscriptions = new Map();
    }

    async ensureRelay(url, params) {
        url = normalizeURL(url);

        let relay = this.relays.get(url);
        if (!relay) {
            relay = new CustomRelay(url, {
                verifyEvent: this.trustedRelayURLs.has(url) ? alwaysTrue : this.verifyEvent,
            });
            if (params && params.connectionTimeout) relay.connectionTimeout = params.connectionTimeout;
            this.relays.set(url, relay);
        }
        await relay.connect();

        return relay;
    }

    close(relays) {
        relays.map(normalizeURL).forEach(url => {
            const relay = this.relays.get(url);
            if (relay) {
                relay.close();
                this.relays.delete(url);
            }
        });
    }

    querySync(relays, filter, params) {
        return new Promise(resolve => {
            const events = [];

            const subcloser = this.subscribeManyEose(relays, [filter], {
                ...params,
                onevent(event) {
                    events.push(event);
                },
                onclose(_) {
                    resolve(events);
                    subcloser.close();
                },
            });
        });
    }

    subscribeMany(relays, filters, params) {
        const subMap = Object.fromEntries(relays.map(url => [url, filters]));
        return this.subscribeManyMap(subMap, params);
    }

    subscribeManyMap(requests, params) {
        if (this.trackRelays) {
            params.receivedEvent = (relay, id) => {
                let set = this.seenOn.get(id);
                if (!set) {
                    set = new Set();
                    this.seenOn.set(id, set);
                }
                set.add(relay);
            };
        }

        const _knownIds = new Set();
        const subs = [];
        const relaysLength = Object.keys(requests).length;

        const eosesReceived = [];
        let handleEose = (i) => {
            eosesReceived[i] = true;
            if (eosesReceived.filter(a => a).length === relaysLength) {
                if (params.oneose) params.oneose();
                handleEose = () => { };
            }
        };

        const closesReceived = [];
        let handleClose = (i, reason) => {
            handleEose(i);
            closesReceived[i] = reason;
            if (closesReceived.filter(a => a).length === relaysLength) {
                if (params.onclose) params.onclose(closesReceived);
                handleClose = () => { };
            }
        };

        const localAlreadyHaveEventHandler = (id) => {
            if (params.alreadyHaveEvent && params.alreadyHaveEvent(id)) {
                return true;
            }
            const have = _knownIds.has(id);
            _knownIds.add(id);
            return have;
        };

        const allOpened = Promise.all(
            Object.entries(requests).map(async (req, i, arr) => {
                if (arr.indexOf(req) !== i) {
                    console.log('Got duplicate url close');
                    handleClose(i, 'duplicate url');
                    return;
                }

                let [url, filters] = req;
                url = normalizeURL(url);


                const subscriptionKey = JSON.stringify({ url, filters });
                if (this.activeSubscriptions.has(subscriptionKey)) {
                    console.log('Got duplicate subscription');
                    handleClose(i, 'duplicate subscription');
                    return;
                }

                let relay;
                try {
                    relay = await this.ensureRelay(url, {
                        connectionTimeout: params.maxWait ? Math.max(params.maxWait * 0.8, params.maxWait - 1000) : undefined,
                    });
                } catch (err) {
                    handleClose(i, (err.message || String(err)));
                    return;
                }

                let subscription = relay.subscribe(filters, {
                    ...params,
                    oneose: () => handleEose(i),
                    onclose: (reason) => handleClose(i, reason),
                    alreadyHaveEvent: localAlreadyHaveEventHandler,
                    eoseTimeout: params.maxWait,
                });

                subs.push(subscription);

                this.activeSubscriptions.set(subscriptionKey, subscription);
            })
        );

        return {
            async close() {
                await allOpened;
                subs.forEach(sub => {
                    sub.close();

                    this.activeSubscriptions?.delete(JSON.stringify({ url: sub.url, filters: sub.filters }));
                });
            }
        };
    }
}



class SimplePool extends CustomSimplePool {
    constructor() {
        super({ verifyEvent })
    }
}
module.exports = SimplePool;