
const getlndInstance = require('../lnd/instance.js');
const getWalletInstance = require('../walletUnlocker/instance.js');
const getSwapClientInstance = require('../loop/instance.js')
const fs = require('fs');
const { nip19, generateSecretKey, getPublicKey } = require('nostr-tools')
const { getConfigFilePath, sleep } = require('../../utils/index.js')
const { execSendMessageAndReturn, relays } = require('../../utils/nostrPool.js');
// const { getInfo } = require('../loop/swapHttpClientService.js')
const packageJSON = require('../../package.json');
//const dayjs = require('dayjs');
const { insertNWC, getPendingChannel } = require('../db/lndSqliteService.js')
const { lndConfigFilePath } = getConfigFilePath()
const wrapperCache = require('../../utils/nodeCache.js')
const getLightningService = () => {
    return getlndInstance().getLightningService();
}

const getWalletService = () => {
    const walletInstance = getWalletInstance();
    const walletUnlockerService = walletInstance.getWalletUnlockerService();
    const walletStateService = walletInstance.getStateService();
    return { walletUnlockerService, walletStateService }
}
const getLoopService = () => {
    const swapClientInstance = getSwapClientInstance();
    const swapClientService = swapClientInstance.getSwapClientService();
    return swapClientService
}

const getNSTClosedChannelList = async () => {
    const lightningService = getLightningService();
    const channelClosedListRet = await lightningService.closedChannels({});
    const list = channelClosedListRet?.channels?.map(channel => {
        let obj = {
            channelId: channel.chan_id,
            closeTx: channel.closing_tx_hash,
            remotePubkey: channel.remote_pubkey,
            channelPoint: channel.channel_point,
            capacity: channel.capacity,
            close_type: channel.close_type,
            settledBalance: channel.settled_balance,
            open_initiator: channel.open_initiator,
            close_initiator: channel.close_initiator,
        }

        return obj
    })
    const channelList = list
    return channelList
}
const getOpenedChannelList = async () => {
    const lightningService = getLightningService();
    const channelListRet = await lightningService.listChannels({});
    const list = channelListRet?.channels?.map(channel => {
        let obj = {
            channelId: channel.chan_id,
            remotePubkey: channel.remote_pubkey,
            channelPoint: channel.channel_point,
            capacity: channel.capacity,
            localBalance: channel.local_balance,
            remoteBalance: channel.remote_balance,
            active: channel.active,
            localChanReserveSat: channel.local_chan_reserve_sat,
            remoteChanReserveSat: channel.remote_chan_reserve_sat,
            commitFee: channel.commit_fee
        }

        return obj
    })
    const channelList = list
    return channelList
}
const getNSTChannelList = async () => {
    const walletState = await getWalletService().walletStateService.getState();
    if (walletState?.state !== 4) {
        return {
            openChannelList: [],
            pendingChannelList: [],
            closedChannelList: []
        }
    }
    const lightningService = getLightningService();
    const rets = await Promise.allSettled([getOpenedChannelList(), lightningService.pendingChannels({}), getNSTClosedChannelList()])
    const channelList = rets[0].value
    const channelPendingListRet = rets[1].value
    const closedChannelList = rets[2].value
    const pendingOpenChannels = channelPendingListRet?.pending_open_channels || [];
    const fundingPendingOpenChannel = await getPendingChannel();
    if (fundingPendingOpenChannel) {
        const isInPendingOpenChanels = pendingOpenChannels?.find(item => item.channel.channel_point === fundingPendingOpenChannel.channel_point)
        if (!isInPendingOpenChanels) {
            pendingOpenChannels.push({
                channel: {
                    capacity: fundingPendingOpenChannel.capacity,
                    channel_point: fundingPendingOpenChannel.channel_point,
                    channel_id: fundingPendingOpenChannel.channel_id,
                    local_balance: 0,
                    remote_balance: 0,
                    status: fundingPendingOpenChannel.status,
                    pending_channel_type: 'FUNDING_SHIM_CHANNEL'
                }
            })
        }
    }

    return {
        openChannelList: channelList,
        pendingChannelList: channelPendingListRet,
        closedChannelList
    }
}
const getNSTNodeInfo = async () => {
    const lndconfig = fs.existsSync(lndConfigFilePath) ? JSON.parse(fs.readFileSync(lndConfigFilePath, 'utf8')) : null
    const walletService = getWalletService();
    const walletState = await walletService.walletStateService.getState()

    let balance = {}
    if (walletState?.state > 2) {
        const lightningService = getLightningService();
        balance = await lightningService.walletBalance()
    }
    const channelList = await getNSTChannelList()
    const cacheInfo = await getCacheNodeInfo();
    const version = packageJSON.version
    const data = {
        pubkey: cacheInfo?.identity_pubkey || lndconfig?.pubkey,
        block_height: cacheInfo?.block_height || 0,
        synced_to_chain: cacheInfo?.synced_to_chain || false,
        name: lndconfig?.username,
        status: walletState,
        owner: lndconfig?.wrapperOwner,
        balance: balance,
        channelList,
        version,
        uri: cacheInfo?.uris?.[0],
        peers: cacheInfo?.peers
    }
    return data
}


const getNSTPendingChannelList = async () => {
    const lightningService = getLightningService();
    const channelPendingListRet = await lightningService.pendingChannels({});
    return channelPendingListRet
}

const isConnectPeer = async ({ node_pubkey }) => {
    const NODE_PUBKEY = node_pubkey ? node_pubkey : process.env.NOSTR_NODE_NPUBKEY
    const lightningService = getLightningService();
    const retListpeers = await lightningService.listPeers({});
    return retListpeers?.peers?.find(peer => peer.pub_key === NODE_PUBKEY)
}

const send = async (args) => {
    const { invoice, withinfo } = args
    const lightningService = getLightningService();
    const ret = await lightningService.sendPaymentSync({ payment_request: invoice })
    if (withinfo) {
        const nodeinfo = await getNSTNodeInfo();
        ret.nodeInfo = nodeinfo
    }
    return ret
}
const receive = async (args) => {
    const { memo, value } = args
    const lightningService = getLightningService();
    const ret = await lightningService.addInvoice({ memo, value })
    return ret
}

const nstOpenChannel = async (args) => {
    const { node_pubkey, host, amount, sat_per_vbyte, fund_max, withinfo } = args
    const lightningService = getLightningService();
    const NODE_PUBKEY = node_pubkey ? node_pubkey : process.env.NOSTR_NODE_NPUBKEY
    //const HOST = host ? host : process.env.NOSTR_NODE_HOST
    const hadConnect = await isConnectPeer({ node_pubkey: NODE_PUBKEY });
    let ret;
    if (!hadConnect) {
        ret = {
            isConnected: false
        }
    } else {
        let request = {
            node_pubkey: NODE_PUBKEY,
            local_funding_amount: amount,
        }
        if (sat_per_vbyte) {
            request.sat_per_vbyte = sat_per_vbyte
        }
        if (fund_max) {
            request.fund_max = fund_max
            request.local_funding_amount = '0'
        }
        //console.log('request', request);
        ret = await lightningService.openChannelSync(request)
        ret.isConnected = true
        console.log('openChannelSync ret--->', request, ret)
    }

    if (withinfo) {
        const nodeinfo = await getNSTNodeInfo();
        ret.nodeInfo = nodeinfo
    }
    return ret
}

const getNSTNodeConfig = async () => {

    const lndconfigJson = fs.existsSync(lndConfigFilePath) ? JSON.parse(fs.readFileSync(lndConfigFilePath, 'utf8')) : null
    if (lndconfigJson) {
        return {
            username: lndconfigJson.username,
            wrapperOwner: lndconfigJson.wrapperOwner,
            wrapperNostrAddr: lndconfigJson.wrapperNostrAddr,
        }
    }
}


const combineNodeInfoAsync = async () => {
    try {
        const lightningService = getLightningService();
        const walletService = getWalletService();
        const walletState = await walletService.walletStateService.getState()
        //console.log('walletState?.state --->', walletState?.state)
        let retInfo = walletState?.state > 2 ? await lightningService.getInfo() : {};
        //console.log("🚀 ~ combineNodeInfoAsync ~ retInfo:", retInfo)
        const retListpeers = walletState?.state > 3 ? await lightningService.listPeers({}) : {};
        if (retListpeers?.peers) {
            retInfo = { ...retInfo, peers: retListpeers?.peers }
        }
        wrapperCache.set('nodeInfo', retInfo)
        return retInfo
    } catch (e) {
        console.log('❌combineNodeInfo err--->', e.message)
    }

}

const getCacheNodeInfo = async () => {
    try {
        const cacheInfo = wrapperCache.get('nodeInfo')
        if (cacheInfo?.identity_pubkey) {
            combineNodeInfoAsync();
            return cacheInfo
        }
        const retInfo = await combineNodeInfoAsync();
        return retInfo
    } catch (e) {
        console.log('❌getCacheInfo err--->', e.message)
    }
}
const registerNode = async () => {
    try {

        const walletService = getWalletService();
        const callRegiste = async () => {
            const lightningService = getLightningService();
            const user = fs.existsSync(lndConfigFilePath) ? JSON.parse(fs.readFileSync(lndConfigFilePath, 'utf8')) : null
            const refInfo = await getCacheNodeInfo();
            const nodepubkey = refInfo?.identity_pubkey
            if (!nodepubkey) {
                throw new Error('nodepubkey is null')
            }
            const sk = user.wrappersk
            const owner = user.wrapperOwner
            const wrapper = user.wrapperNostrAddr
            const name = user.username
            const msgStr = `${nodepubkey}_${wrapper}_${owner}_${name}`
            const signatureRet = await lightningService.signMessage({
                msg: Buffer.from(msgStr),
            })
            const signature = signatureRet?.signature

            const sendTo = nip19.decode(user.resiteRobot).data;
            const message = `register micro pubkey ${nodepubkey} owner ${owner} name ${name} signature ${signature} npub ${wrapper}`
            const registerRet = await execSendMessageAndReturn({
                message: message,
                sendToNostrAddress: sendTo,
                robotPrivatekey: sk,
                kind: 4,
                from: nip19.decode(wrapper).data
            }).catch(e => {
                console.log('❌resite err', e.message)
            })
            if (registerRet?.code === 0) {
                user.registe = true
                user.pubkey = nodepubkey
                fs.writeFileSync(lndConfigFilePath, JSON.stringify(user, null, 2));
                // /console.log('-> start register node')
            }
            return registerRet
        }
        let callTimes = 0;
        let registerRet = null
        while (true) {
            callTimes++;
            if (callTimes > 6) {
                break;
            }
            const walletState = await walletService.walletStateService.getState();

            if (walletState?.state > 2) {
                //console.log(`🚀Current walletState:${walletState?.state},start register--${dayjs().format('YYYY-MM-DD HH:mm:ss')}`)
                registerRet = await callRegiste();
                console.log("🚀 ~ registerNode ~ registerRet:", registerRet)
                if (registerRet && registerRet?.code !== 500) {
                    if (!wrapperCache.get('hasRegistered')) {
                        console.log(`register node success`, registerRet)
                    }
                    break;
                } else {
                    console.error(`❌register failed--->`, registerRet?.data)
                    await sleep(5000)
                    continue;
                }
            }
            console.log(`wallet current state is ${walletState?.state}, min wallet state is 3, will retry after 5s.`)
            await sleep(5000);
        }
        if (!registerRet) {
            registerRet = {
                code: 500,
                message: 'Wallet not ready or locked'
            }
        }
        return registerRet
    }
    catch (e) {
        console.log(`❌Register node err--->`, e.message)
        return e.message
    }

}

const resiterNodeLoop = async () => {
    clearInterval(global.registeNodeTimer);

    const fnRegisterNode = async () => {
        const registeRet = await registerNode().catch(e => {
            console.log(`❌Loop Register node err--->`, e.message)
        })
        const hasRegistered = wrapperCache.get('hasRegistered')
        if (!hasRegistered) {
            if (registeRet?.code !== 0) {
                console.log(`❌Loop Register node err--->,will retry after 1 min`, registeRet?.data)
            } else {
                console.log(`✅ Loop Register node success---> will retry after 1 min`)
                wrapperCache.set('hasRegistered', true)
            }
        }
    }
    fnRegisterNode().catch(e => {
        console.log('Register error:', e.message)
    });
    global.registeNodeTimer = setInterval(() => {
        fnRegisterNode().catch(e => {
            console.log('❌Register loop error:', e.message)
        })
    }, 1000 * 60 * 1)
}

const wrapperInitWallet = async (args) => {
    const { walletUnlockerService } = getWalletService();
    const { macaroonPath } = getConfigFilePath()
    const { wallet_password } = args
    const genSeedRet = await walletUnlockerService.genSeed({
    }).catch(e => {
        console.log('🚀-->', e.message)
    })
    if (genSeedRet?.cipher_seed_mnemonic) {
        //console.log('genSeedRet?.cipher_seed_mnemonic', JSON.stringify(genSeedRet?.cipher_seed_mnemonic))
        wrapperCache.set('cipherSeedMnemonic', genSeedRet?.cipher_seed_mnemonic, 60 * 60)
    }
    const ret = await walletUnlockerService.initWallet({
        wallet_password: Buffer.from(wallet_password),
        cipher_seed_mnemonic: genSeedRet?.cipher_seed_mnemonic,
        stateless_init: process.env.DEBUG == 'true' ? false : true
    })
    if (ret?.admin_macaroon) {
        fs.writeFileSync(macaroonPath, ret.admin_macaroon, { flag: 'w' })
    }
    return ret

}

const nstInitWallet = async (args) => {
    const { password, withinfo } = args
    if (!password) {
        throw new Error('Password is null.')
    }
    const passwordToStr = password?.toString()
    if (passwordToStr && passwordToStr.length < 8) {
        throw new Error('Password length must be at least 8 characters.')
    }
    const { lndConfigFilePath, macaroonPath } = getConfigFilePath()
    if (!fs.existsSync(lndConfigFilePath)) {
        throw new Error('Please call initOwner first.')
    }
    if (fs.existsSync(macaroonPath)) {
        throw new Error('You have already initialized.')
    }
    await wrapperInitWallet({
        wallet_password: passwordToStr
    })
    registerNode();
    const lndConfig = JSON.parse(fs.readFileSync(lndConfigFilePath, 'utf8'))
    lndConfig.hasInitWallet = true
    fs.writeFileSync(lndConfigFilePath, JSON.stringify(lndConfig, null, 2));
    const cipherSeedMnemonic = wrapperCache.get('cipherSeedMnemonic');
    const ret = {
        message: 'Init wallet success.',
        cipherSeedMnemonic
    }
    if (withinfo) {
        ret.nodeInfo = await getNSTNodeInfo();
    }
    return ret
}

const nstSendCoins = async (args) => {
    const { addr, amount, sat_per_vbyte, send_all, withinfo } = args
    const lightningService = getLightningService();

    const request = {
        addr,
    }
    if (amount) {
        request.amount = amount
    }
    if (sat_per_vbyte) {
        request.sat_per_vbyte = sat_per_vbyte
    }
    if (send_all) {
        request.send_all = send_all
    }
    //console.log('sendcoins', request)
    const ret = await lightningService.sendCoins(request)
    if (withinfo) {
        const nodeinfo = await getNSTNodeInfo();
        ret.nodeInfo = nodeinfo
    }
    return ret
}

const nstCloseChannel = async (args) => {
    const lightningService = getLightningService();
    const { withinfo, ...params } = args
    const closeRet = await lightningService.closeChannel(params);
    if (withinfo) {
        const nodeinfo = await getNSTNodeInfo();
        closeRet.nodeInfo = nodeinfo
    }
    return closeRet
}

const nstConnectPeer = async (args) => {
    const { pubkey, host, perm, timeout, withinfo } = args
    const NODE_PUBKEY = pubkey ? pubkey : process.env.NOSTR_NODE_NPUBKEY
    const HOST = host ? host : process.env.NOSTR_NODE_HOST

    const lightningService = getLightningService();
    let ret = false
    let retryMax = 20;
    const ifConnected = await isConnectPeer({ node_pubkey: NODE_PUBKEY });

    if (!!ifConnected) {
        ret = {
            isConnected: true
        }
    } else {
        console.log('start reconnect peer')
        const res = await lightningService.connectPeer({
            addr: {
                pubkey: NODE_PUBKEY,
                host: HOST
            },
            perm: perm || false,
            timeout: timeout || 30
        }).catch(e => {
            console.log('❌connectPeer err--->', e.message)
        })
        console.log('res', res)
        let cur = 0;
        while (true) {
            cur++;
            if (cur > retryMax) {
                ret = {
                    isConnected: false
                }
                break;
            }
            const isConnected = await isConnectPeer({ node_pubkey: NODE_PUBKEY });
            if (isConnected) {
                ret = {
                    isConnected: true
                }
                break;
            } else {
                await sleep(1000);
                continue;
            }
        }
    }

    if (withinfo) {
        const nodeinfo = await getNSTNodeInfo();
        ret.nodeInfo = nodeinfo
    }
    return ret
}

const nstUnlock = async (args) => {
    const { wallet_password, withinfo } = args
    const { walletUnlockerService } = getWalletService();
    const retChangePassword = await walletUnlockerService.changePassword({
        current_password: Buffer.from(wallet_password),
        new_password: Buffer.from(wallet_password),
        stateless_init: process.env.DEBUG == 'true' ? false : true
    })
    if (retChangePassword?.admin_macaroon) {
        const { macaroonPath } = getConfigFilePath()
        fs.writeFileSync(macaroonPath, retChangePassword.admin_macaroon, { flag: 'w' })
    }
    const ret = {
        msg: 'Unlock success.'
    }
    if (withinfo) {
        const nodeinfo = await getNSTNodeInfo();
        ret.nodeInfo = nodeinfo
    }
    return ret
}
const generateNWCStr = async () => {
    const { lndConfigFilePath } = getConfigFilePath()
    if (!fs.existsSync(lndConfigFilePath)) {
        throw new Error('Please init the wallet first.')
    }
    const lndConfig = JSON.parse(fs.readFileSync(lndConfigFilePath, 'utf8'))
    const { wrapperNostrAddr } = lndConfig;
    const p = nip19.decode(wrapperNostrAddr).data
    const relay = relays[0]
    const skBuffer = generateSecretKey();
    const secret = Buffer.from(skBuffer).toString('hex')
    const pubkey = getPublicKey(secret);
    const retInsert = await insertNWC({ pubkey, sk: secret, relay }).catch(e => {
        console.log(e.message);
    });
    if (retInsert === 1) {
        console.log('insert new nwc success.');
        return { connectStr: `nostr+walletconnect://${p}?relay=${relay}&secret=${secret}` }
    }
    throw new Error('Get nwc error')
}

/* loop start */
const getLoopInfo = async () => {
    const swapClientService = getLoopService();
    const swapInfo = await swapClientService.getInfo();
    return swapInfo

}
module.exports = {
    send,
    receive,
    getNSTNodeInfo,
    getNSTChannelList,
    getNSTPendingChannelList,
    getNSTClosedChannelList,
    nstOpenChannel,
    getNSTNodeConfig,
    registerNode,
    wrapperInitWallet,
    nstInitWallet,
    resiterNodeLoop,
    isConnectPeer,
    nstSendCoins,
    nstCloseChannel,
    nstConnectPeer,
    nstUnlock,
    generateNWCStr,
    getLoopInfo
}