const { getWalletService, getWalletState, getLightningService, writeLNDConfig, getLNDConfigJson } = require('../common/index.js')
const getSwapClientInstance = require('../loop/instance.js')
const fs = require('fs');
const path = require('path');
const { nip19, nip04, generateSecretKey, getPublicKey } = require('nostr-tools')
const { getConfigFilePath, sleep, isInit, storeEnctryptAdminMacaroon, filterParams, setCacheMacaroon, storeEnctryptLoopMacaroon, decyptWrapperSK } = require('../../utils/index.js')
const { execSendMessageAndReturn, relays } = require('../../utils/nostrPool.js');
const { WALLET_STATE_CODE } = require('../../constants/index.js')
const packageJSON = require('../../package.json');
const { insertNWC, getPendingChannel } = require('../db/lndSqliteService.js')

const wrapperCache = require('../../utils/nodeCache.js')
const exec = require('child_process').exec;
const Logger = require('../../log4js.js')
const logger = new Logger('default')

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
    const { isMacaroonDecrypted } = isInit();
    let nodeState = walletState?.state
    if (nodeState !== 4 || !isMacaroonDecrypted) {
        return {
            openChannelList: [],
            pendingChannelList: [],
            closedChannelList: []
        }
    }
    const lightningService = getLightningService();
    const rets = await Promise.allSettled([getOpenedChannelList(), lightningService.pendingChannels({}), getNSTClosedChannelList()])
    const errors = rets?.filter(p => p.status === 'rejected')?.map(p => p.reason);
    if (errors && errors.length > 0) {
        logger.error(`getNSTChannelList ~ errors:${JSON.stringify(errors)}`)
    }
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
    const lndconfig = getLNDConfigJson();
    const combineInfo = await combineNodeInfoAsync();
    const version = packageJSON.version
    const data = {
        pubkey: combineInfo?.identity_pubkey || lndconfig?.pubkey,
        block_height: combineInfo?.block_height || 0,
        synced_to_chain: combineInfo?.synced_to_chain || false,
        name: lndconfig?.username,
        status: { state: combineInfo?.state },
        owner: lndconfig?.owner,
        nodeAddr: lndconfig.nodeAddr,
        balance: combineInfo?.balance,
        channelList: combineInfo?.channelList,
        version,
        uri: combineInfo?.uris?.[0],
        peers: combineInfo?.peers,
        nodeType: lndconfig.nodeType,
        miningRate: lndconfig.miningRate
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
    return retListpeers?.peers?.findIndex(peer => peer.pub_key === NODE_PUBKEY) > -1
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
            min_confs: 1
        }
        if (sat_per_vbyte) {
            request.sat_per_vbyte = sat_per_vbyte
        }
        if (fund_max) {
            request.fund_max = fund_max
            request.local_funding_amount = '0'
        }
        //logger.info('request', request);
        ret = await lightningService.openChannelSync(request)
        ret.isConnected = true
        logger.info('openChannelSync ret--->', request, ret)
    }

    if (withinfo) {

        const nodeinfo = await getNSTNodeInfo();
        ret.nodeInfo = nodeinfo
    }
    return ret
}

const getNSTNodeConfig = async () => {

    const lndconfigJson = getLNDConfigJson();
    if (lndconfigJson) {
        return {
            username: lndconfigJson.username,
            owner: lndconfigJson.owner,
            nodeAddr: lndconfigJson.nodeAddr,
        }
    }
}


const combineNodeInfoAsync = async () => {
    let retInfo = {};
    try {
        const walletService = getWalletService();
        const walletState = await walletService.walletStateService.getState()
        let state = walletState?.state
        logger.info(`combineNodeInfoAsync ~ state:${state}`)
        if (state > WALLET_STATE_CODE.UNLOCKED) {
            if (!isMacaroonDecrypted) {
                state = WALLET_STATE_CODE.LOCKED
            }
        }

        if (state > WALLET_STATE_CODE.UNLOCKED && isMacaroonDecrypted && state !== WALLET_STATE_CODE.WAITING_TO_START) {
            let lightningService = getLightningService();
            if (!wrapperCache.get('nodeInfo')) {
                const ret = await Promise.allSettled([lightningService.getInfo(), lightningService.walletBalance(), lightningService.listPeers({})])
                retInfo = ret[0].value
                wrapperCache.set('nodeInfo', ret[0].value)
                const balance = ret[1].value
                const retListpeers = ret[2].value
                logger.info(`🚀 ~ Listpeers:${retListpeers?.peers?.map(item => item.pub_key)}`);
                const errors = ret?.filter(p => p.status === 'rejected')?.map(p => p.reason);
                if (errors && errors.length > 0) {
                    logger.error(`combineNodeInfoAsync ~ errors:${JSON.stringify(errors)}`)
                }
                retInfo = {
                    ...retInfo,
                    balance,
                    peers: retListpeers?.peers || []
                }
            } else {
                const ret = await Promise.allSettled([lightningService.walletBalance(), lightningService.listPeers({})])
                retInfo = wrapperCache.get('nodeInfo')
                const balance = ret[0].value
                const retListpeers = ret[1].value
                logger.info(`🚀 ~ Listpeers:${retListpeers?.peers?.map(item => item.pub_key)}`);
                const errors = ret?.filter(p => p.status === 'rejected')?.map(p => p.reason);
                if (errors && errors.length > 0) {
                    logger.error(`combineNodeInfoAsync ~ errors:${JSON.stringify(errors)}`)
                }

                retInfo = {
                    ...retInfo,
                    balance,
                    peers: retListpeers?.peers || []
                }
            }

        }
        if (state === WALLET_STATE_CODE.SERVER_ACTIVE && isMacaroonDecrypted && state !== WALLET_STATE_CODE.WAITING_TO_START) {
            const channelList = await getNSTChannelList()
            retInfo = { ...retInfo, channelList }
        }
        retInfo = {
            ...retInfo,
            state
        }
        logger.info(`✅combineNodeInfoAsync success--->${retInfo.state}`)

        return retInfo
    } catch (e) {
        logger.info(`❌combineNodeInfo err--->${e.message}`)
        return retInfo
    }

}

const getNodeInfo = async () => {
    const lightningService = getLightningService();
    const nodeInfo = await lightningService.getInfo();
    wrapperCache.set('nodeInfo', nodeInfo)
    return nodeInfo
}
const getCacheNodeInfo = async (refresh = true) => {
    try {
        const cacheInfo = wrapperCache.get('nodeInfo')
        if (cacheInfo?.identity_pubkey) {
            if (refresh) {
                getNodeInfo();
            }
            return cacheInfo
        }
        const retInfo = await getNodeInfo();
        return retInfo
    } catch (e) {
        logger.info('❌getCacheInfo err--->', e.message)
    }
}


const callRegiste = async () => {
    const user = getLNDConfigJson();
    const walletState = await getWalletState();
    logger.info(`Current Wallet State:${walletState}`)

    const { isMacaroonDecrypted } = isInit();
    if (!isMacaroonDecrypted) {
        throw new Error('Macaroon is not init.')
    }
    if (walletState < WALLET_STATE_CODE.RPC_ACTIVE || walletState === WALLET_STATE_CODE.WAITING_TO_START) {
        throw new Error('Wallet not ready or locked');
    }


    const refInfo = await getCacheNodeInfo(false)
    const nodepubkey = refInfo?.identity_pubkey
    if (!nodepubkey) {
        throw new Error('nodepubkey is null')
    }
    const sk = user.wrappersk
    const owner = user.owner
    const wrapper = user.nodeAddr
    const name = user.username
    const msgStr = `${nodepubkey}_${wrapper}_${owner}_${name}`

    let signature = wrapperCache.get('signRegiste');
    if (!signature) {
        console.log('signature not in cache.')
        const lightningService = getLightningService()
        const signatureRet = await lightningService.signMessage({
            msg: Buffer.from(msgStr),
        })
        signature = signatureRet?.signature
        wrapperCache.set('signRegiste', signature)
    }

    const sendTo = nip19.decode(user.officialAddr).data;
    const message = `register micro pubkey ${nodepubkey} owner ${owner} name ${name} signature ${signature} npub ${wrapper}`

    const registerRet = await execSendMessageAndReturn({
        message: message,
        sendToNostrAddress: sendTo,
        robotPrivatekey: sk,
        kind: 4,
        from: nip19.decode(wrapper).data,
        isWaitReturn: !wrapperCache.get('hasRegistered')
    }).catch(e => {
        logger.error(`❌resite err,${e.message}`)
    })
    if (registerRet?.code === 0) {
        logger.info(`✅ Register node success`)
        if (!user.registe) {
            user.registe = true
            user.pubkey = nodepubkey
            writeLNDConfig(user)
            wrapperCache.set('hasRegistered', true)
        }
    } else {
        logger.error(`❌ Register node err:${registerRet?.data}`)
    }
    return registerRet
}
const registerNode = async () => {
    let callTimes = 0;
    let registerRet = null
    while (true) {
        callTimes++;
        if (callTimes > 10) {
            break;
        }
        registerRet = await callRegiste().catch(e => {
            logger.warn(`Register node err--->${e.message}`)
        });
        logger.info("🚀 ~ registerNode ~ registerRet:", registerRet)
        if (registerRet && registerRet?.code !== 500) {
            if (!wrapperCache.get('hasRegistered')) {
                logger.info(`register node success:${registerRet}`)
            }
            break;
        }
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
const bakeLoopMacaroon = async (secret) => {
    const { walletStateService } = getWalletService();
    const lightningService = getLightningService();
    while (true) {
        try {
            const walletState = await walletStateService.getState();
            if (walletState.state !== WALLET_STATE_CODE.SERVER_ACTIVE) {
                await sleep(5000);
                continue;
            }
            const permissions = [
                { entity: 'uri', action: '/looprpc.SwapClient/GetInfo' },
                { entity: 'uri', action: '/looprpc.SwapClient/LoopOut' },
                { entity: 'uri', action: '/looprpc.SwapClient/LoopIn' },
                { entity: 'uri', action: '/looprpc.SwapClient/ListSwaps' },
                { entity: 'uri', action: '/looprpc.SwapClient/SwapInfo' },
                { entity: 'uri', action: '/looprpc.SwapClient/AbandonSwap' },
                { entity: 'uri', action: '/looprpc.SwapClient/Monitor' },
                { entity: 'uri', action: '/looprpc.SwapClient/LoopOutTerms' },
                { entity: 'uri', action: '/looprpc.SwapClient/LoopOutQuote' },
                { entity: 'uri', action: '/looprpc.SwapClient/GetLoopInTerms' },
                { entity: 'uri', action: '/looprpc.SwapClient/GetLoopInQuote' },
            ];
            const bakeMacaroonRequest = {
                permissions,
                root_key_id: '18441921392371827000'
            };

            const bakeMacarnoonRet = await lightningService.bakeMacaroon(bakeMacaroonRequest);
            if (bakeMacarnoonRet?.macaroon) {
                const bufferBakeMacaroon = Buffer.from(bakeMacarnoonRet?.macaroon, 'hex')
                storeEnctryptLoopMacaroon(bufferBakeMacaroon, secret)
            }
            break;
        } catch (e) {
            logger.info('❌bakeLoopMacaroon err--->', e.message)
            await sleep(5000);
            continue;
        }

    }

}

const wrapperInitWallet = async (args) => {
    const { walletUnlockerService } = getWalletService();
    const { wallet_password, cipher_seed_mnemonic } = args
    if (!cipher_seed_mnemonic) {
        const genSeedRet = await walletUnlockerService.genSeed({
        })
        if (genSeedRet?.cipher_seed_mnemonic) {
            const seedMnemonic = genSeedRet?.cipher_seed_mnemonic
            wrapperCache.set('cipherSeedMnemonic', seedMnemonic)
        }
    } else {
        wrapperCache.set('cipherSeedMnemonic', cipher_seed_mnemonic)
    }
    const seed = wrapperCache.get('cipherSeedMnemonic')
    if (!seed) {
        throw new Error('Get seed error.')
    }
    const ret = await walletUnlockerService.initWallet({
        wallet_password: Buffer.from(wallet_password),
        cipher_seed_mnemonic: seed,
        stateless_init: process.env.DEBUG == 'true' ? false : true
    })
    logger.info(`Call initWallet RPC response ->macaroon length:${ret?.admin_macaroon?.length}`)
    if (ret?.admin_macaroon) {
        storeEnctryptAdminMacaroon(ret?.admin_macaroon, wallet_password)
        if (process.env.NETWORK === 'mainnet') {
            bakeLoopMacaroon(wallet_password)
        }
    }
    return ret
}

const nstGenseed = async (args) => {
    const { walletUnlockerService } = getWalletService();
    const cacheSeed = wrapperCache.get('cipherSeedMnemonic');
    if (cacheSeed) {
        return { cipherSeedMnemonic: cacheSeed }
    }
    const genSeedRet = await walletUnlockerService.genSeed({})
    if (genSeedRet?.cipher_seed_mnemonic) {
        cipher_seed_mnemonic = genSeedRet?.cipher_seed_mnemonic
        wrapperCache.set('cipherSeedMnemonic', cipher_seed_mnemonic)
        return { cipherSeedMnemonic: cipher_seed_mnemonic }
    }
    throw new Error('Get seed error.')
}
const nstInitWallet = async (args) => {
    const { password, withinfo, cipher_seed_mnemonic } = args
    if (!password) {
        throw new Error('Password is null.')
    }
    let passwordToStr = '';
    let seed;
    let lndConfig = getLNDConfigJson();
    const sk = lndConfig.wrappersk
    const from = getPublicKey(getPublicKey(sk))

    const decodeWalletPassword = await nip04.decrypt(sk, from, password)
    passwordToStr = decodeWalletPassword.toString()


    if (cipher_seed_mnemonic) {
        seed = JSON.parse(await nip04.decrypt(sk, from, cipher_seed_mnemonic))
    }

    if (passwordToStr && passwordToStr.length < 8) {
        throw new Error('Password length must be at least 8 characters.')
    }
    const { isInitOwner, isMacaroonDecrypted } = isInit()
    if (!isInitOwner) {
        throw new Error('Please call initOwner first.')
    }
    if (isMacaroonDecrypted) {
        throw new Error('You have already initialized.')
    }

    await wrapperInitWallet({
        wallet_password: passwordToStr,
        cipher_seed_mnemonic: seed
    })
    registerNode();
    lndConfig.hasInitWallet = true
    writeLNDConfig(lndConfig)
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
    console.log("🚀 ~ nstSendCoins ~ addr:", addr)
    const lightningService = getLightningService();

    let req = {
        addr: addr,
    }
    if (amount) {
        req.amount = amount
    }
    if (sat_per_vbyte) {
        req.sat_per_vbyte = Number(sat_per_vbyte)
    }
    if (send_all) {
        req.send_all = send_all
    }
    // /console.log('sendcoins---->', req)
    const ret = await lightningService.sendCoins(req)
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
        logger.info('start reconnect peer')
        const res = await lightningService.connectPeer({
            addr: {
                pubkey: NODE_PUBKEY,
                host: HOST
            },
            perm: perm || false,
            timeout: timeout || 30
        }).catch(e => {
            logger.info('❌connectPeer err--->', e.message)
        })
        logger.info('res', res)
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

    const lndConfig = getLNDConfigJson();

    const sk = lndConfig.wrappersk
    const from = getPublicKey(getPublicKey(sk))

    const password = await nip04.decrypt(sk, from, wallet_password)
    const decodeWalletPassword = password;
    const { walletUnlockerService } = getWalletService();
    const walletState = await getWalletService().walletStateService.getState();
    const state = walletState?.state
    if (state > WALLET_STATE_CODE.UNLOCKED && state < WALLET_STATE_CODE.WAITING_TO_START) {
        setCacheMacaroon(decodeWalletPassword)
    } else {
        const retChangePassword = await walletUnlockerService.changePassword({
            current_password: Buffer.from(decodeWalletPassword),
            new_password: Buffer.from(decodeWalletPassword),
            stateless_init: process.env.DEBUG == 'true' ? false : true,
        })

        if (retChangePassword?.admin_macaroon) {
            storeEnctryptAdminMacaroon(retChangePassword?.admin_macaroon, decodeWalletPassword)
            if (process.env.NETWORK === 'mainnet') {
                bakeLoopMacaroon(decodeWalletPassword)
            }
        }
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

const nstUnlockForce = async (args) => {
    const { wallet_password, withinfo, recovery_window } = args
    const { walletUnlockerService } = getWalletService();
    const recovery_window_number = Number(recovery_window) || 2500

    const ret = await walletUnlockerService.unlockWallet({
        wallet_password: Buffer.from(wallet_password),
        recovery_window: recovery_window_number,
        stateless_init: process.env.DEBUG == 'true' ? false : true,
    })
    logger.info('ret--->', ret);
    setCacheMacaroon(wallet_password)
    return {
        msg: 'Unlock success.'
    }

}
const generateNWCStr = async () => {
    const { lndConfigFilePath } = getConfigFilePath()
    if (!fs.existsSync(lndConfigFilePath)) {
        throw new Error('Please init the wallet first.')
    }
    const lndConfig = JSON.parse(fs.readFileSync(lndConfigFilePath, 'utf8'))
    const { nodeAddr } = lndConfig;
    const p = nip19.decode(nodeAddr).data
    const relay = process.env.OFFICAL_RELAY_URI
    const skBuffer = generateSecretKey();
    const secret = Buffer.from(skBuffer).toString('hex')
    const pubkey = getPublicKey(secret);
    const retInsert = await insertNWC({ pubkey, sk: secret, relay }).catch(e => {
        logger.info(e.message);
    });
    if (retInsert === 1) {
        logger.info('insert new nwc success.');
        return { connectStr: `nostr+walletconnect://${p}?relay=${relay}&secret=${secret}` }
    }
    throw new Error('Get nwc error')
}

const nstBakeNode = async (args) => {
    const { withinfo } = args
    const { channelBackupPath, lndNodeOriginPath, targetNodeBackupPath } = getConfigFilePath();
    const lightningService = getLightningService();
    const response = await lightningService.exportAllChannelBackups({});
    fs.writeFileSync(channelBackupPath, response.multi_chan_backup.multi_chan_backup);
    await lightningService.stopDaemon({});
    const dir = path.dirname(lndNodeOriginPath)
    const base = path.basename(lndNodeOriginPath);
    const cmdStr = `cd ${dir} && tar -zcvf ${targetNodeBackupPath} ${base}`;
    const promiseTar = new Promise((resolve, reject) => {
        exec(cmdStr, function (err, stdout, stderr) {
            if (err) {
                reject(err)
            } else {
                resolve('success.')
            }
        });
    })

    const bakeNodeFile = await promiseTar;
    const ret = {
        channelBakeup: 'success.',
        nodeBackup: bakeNodeFile
    }
    if (withinfo) {
        await sleep(3000);

        const nodeinfo = await getNSTNodeInfo();
        ret.nodeInfo = nodeinfo
    }
    return ret


}

const nstRestoreNode = async (args) => {
    const { withinfo } = args
    const lightningService = getLightningService();
    //const { channelBackupPath } = getConfigFilePath();
    // const channelBackup = fs.readFileSync(channelBackupPath);

    // const hex = channelBackup.toString('hex')


    /* const response = await lightningService.restoreChannelBackups({
        multi_chan_backup: Buffer.from(hex, 'hex')
    });
    logger.info('response', response) */
    //stop node
    await lightningService.stopDaemon({}).catch(e => {
        logger.info('❌stopDaemon err--->', e.message)
    });


    const { basePath, targetNodeBackupPath } = getConfigFilePath();

    const cmdStr = `tar -zxvf ${targetNodeBackupPath} -C ${basePath}`;

    const promiseTar = new Promise((resolve, reject) => {
        exec(cmdStr, function (err, stdout, stderr) {
            if (err) {
                reject(err)
            } else {
                resolve('success.')
            }
        });
    })

    const tarRet = await promiseTar;
    const ret = {
        //channelRestore: response,
        nodeRestore: tarRet
    }
    if (withinfo) {
        const nodeinfo = await getNSTNodeInfo();
        ret.nodeInfo = nodeinfo
    }
    return ret
}

const nstRestoreChannels = async (args) => {
    const { withinfo } = args
    const lightningService = getLightningService();
    const { channelBackupPath } = getConfigFilePath();
    const channelBackup = fs.readFileSync(channelBackupPath);
    const hex = channelBackup.toString('hex')
    const response = await lightningService.restoreChannelBackups({
        multi_chan_backup: Buffer.from(hex, 'hex')
    });
    return {
        channelRestore: response
    }
}

/* loop start */
const nstGetLoopInfo = async () => {
    const swapClientService = getLoopService();
    const loopInfo = await swapClientService.getInfo({});
    return loopInfo
}
const nstGetLoopInQuote = async (args) => {
    const { amt } = args
    const swapClientService = getLoopService();
    const retLoopInQuote = await swapClientService.getLoopInQuote({
        amt: amt, // min 250000
    })
    return retLoopInQuote
}
const nstGetLoopOutQuote = async (args) => {
    const { amt } = args
    const swapClientService = getLoopService();
    const retLoopOutQuote = await swapClientService.loopOutQuote({
        amt: amt, // min 250000
    })
    return retLoopOutQuote
}
const nstLoopIn = async (args) => {
    const { amt, max_swap_fee, max_miner_fee } = args
    const request = filterParams({ amt, max_swap_fee, max_miner_fee })
    const swapClientService = getLoopService();
    const loopInRet = await swapClientService.loopIn(request)
    return loopInRet
}

const nstLoopOut = async (args) => {
    const { amt, dest, max_swap_fee, max_prepay_amt } = args
    const request = filterParams({ amt, dest, max_swap_fee, max_prepay_amt })
    const swapClientService = getLoopService();
    const loopOutRet = await swapClientService.loopOut(request)
    return loopOutRet
}
const nstSignMessage = async (args) => {
    const { msg } = args
    const lightningService = getLightningService();
    const ret = await lightningService.signMessage({
        msg: Buffer.from(msg),
    })
    return ret
}
const nstVerifyMessage = async (args) => {
    const { msg, signature } = args
    const lightningService = getLightningService();
    const ret = await lightningService.verifyMessage({
        msg: Buffer.from(msg),
        signature
    })
    return ret
}

module.exports = {
    getWalletState,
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
    nstGenseed,
    isConnectPeer,
    nstSendCoins,
    nstCloseChannel,
    nstConnectPeer,
    nstUnlock,
    nstUnlockForce,
    generateNWCStr,
    nstGetLoopInfo,
    nstBakeNode,
    nstRestoreNode,
    nstRestoreChannels,
    callRegiste,
    nstGetLoopInQuote,
    nstGetLoopOutQuote,
    nstLoopIn,
    nstLoopOut,
    nstSignMessage,
    nstVerifyMessage
}