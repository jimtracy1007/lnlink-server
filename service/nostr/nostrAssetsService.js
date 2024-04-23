
const getlndInstance = require('../lnd/instance');
const getWalletInstance = require('../walletUnlocker/instance');
//const bitcoin = require('../../utils/mempool')
const fs = require('fs');
const { nip19 } = require('nostr-tools')
const { getConfigFilePath, sleep } = require('../../utils/index.js')
const { execSendMessageAndReturn } = require('../../utils/nostrPool.js');
const { WALLET_STATE } = require('../../constants/index.js');
const dayjs = require('dayjs');
let lndInstance = null;
let lightningService = null;
let walletInstance = null;
let walletUnlockerService = null;
let walletStateService = null;
const { lndConfigFilePath } = getConfigFilePath()

const getLightningService = () => {
    if (lightningService == null) {
        lndInstance = getlndInstance();
        lightningService = lndInstance.getLightningService();
    }
    return lightningService
}
const getWalletService = () => {
    if (walletUnlockerService == null) {
        walletInstance = getWalletInstance();
        walletUnlockerService = walletInstance.getWalletUnlockerService();
        walletStateService = walletInstance.getStateService();
    }
    return { walletUnlockerService, walletStateService }
}



const getChannelDetailFromMemopool = async (chan_id) => {
    const isTestnet = process.env.NETWORK === 'testnet'
    const url = isTestnet ? 'https://mempool.space/testnet/api/v1/lightning/channels' : 'https://mempool.space/api/v1/lightning/channels'
    let ret = null
    try {
        ret = await (await fetch(`${url}/${chan_id}`)).json();
    } catch (e) {
    }
    return ret
}
const getNSTClosedChannelList = async () => {
    const lightningService = getLightningService();
    const channelClosedListRet = await lightningService.closedChannels({});
    const channelPromises = channelClosedListRet?.channels?.map(async channel => {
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
        const channleDetail = await getChannelDetailFromMemopool(channel.chan_id);
        obj.closingDate = channleDetail?.closing_date ? new Date(channleDetail?.created).getTime() / 1000 : null;
        return obj
    })
    const channelList = await Promise.all(channelPromises)
    return channelList
}
const getOpenedChannelList = async () => {
    const lightningService = getLightningService();
    const channelListRet = await lightningService.listChannels({});
    const channelPromises = channelListRet?.channels?.map(async channel => {
        let obj = {
            channelId: channel.chan_id,
            remotePubkey: channel.remote_pubkey,
            channelPoint: channel.channel_point,
            capacity: channel.capacity,
            localBalance: channel.local_balance,
            remoteBalance: channel.remote_balance,
            active: channel.active
        }
        const channleDetail = await getChannelDetailFromMemopool(channel.chan_id);
        obj.createTime = channleDetail?.created ? new Date(channleDetail?.created).getTime() / 1000 : null;
        return obj
    })
    const channelList = await Promise.all(channelPromises).catch(e => {
        return []
    })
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
    return {
        openChannelList: channelList,
        pendingChannelList: channelPendingListRet,
        closedChannelList
    }
}
const getNSTNodeInfo = async () => {
    const lndconfig = fs.existsSync(lndConfigFilePath) ? JSON.parse(fs.readFileSync(lndConfigFilePath, 'utf8')) : null
    const walletService = getWalletService();
    //const rets = await Promise.allSettled([walletService.walletStateService.getState(), lightningService.walletBalance(), getNSTChannelList()])
    const walletState = await walletService.walletStateService.getState()

    let balance = {}
    if (walletState?.state > 1) {
        const lightningService = getLightningService();
        balance = await lightningService.walletBalance()
    }
    const channelList = await getNSTChannelList()

    const data = {
        pubkey: lndconfig?.pubkey,
        name: lndconfig?.username,
        status: walletState,
        owner: lndconfig?.wrapperOwner,
        balance: balance,
        channelList
    }
    return data
}


const getNSTPendingChannelList = async () => {
    const lightningService = getLightningService();
    const channelPendingListRet = await lightningService.pendingChannels({});
    return channelPendingListRet
}

const isConnectPeer = async ({ node_pubkey }) => {
    const retListpeers = await lightningService.listPeers({});
    return retListpeers?.peers?.find(peer => peer.pub_key === node_pubkey)
}

const send = async (args) => {

    const { invoice, node_pubkey, host } = args
    const lightningService = getLightningService();
    if (node_pubkey && host) {
        const hadConnect = await isConnectPeer({ node_pubkey });
        if (!hadConnect) {
            await lightningService.connectPeer({
                addr: {
                    pubkey: node_pubkey,
                    host: host
                },
                perm: false,
                timeout: 30
            })
        }
    }

    const ret = await lightningService.sendPaymentSync({ payment_request: invoice })
    return ret
}
const receive = async (args) => {
    const { memo, value, node_pubkey, host } = args
    const lightningService = getLightningService();
    if (node_pubkey, host) {
        const hadConnect = await isConnectPeer({ node_pubkey });
        if (!hadConnect) {
            await lightningService.connectPeer({
                addr: {
                    pubkey: node_pubkey,
                    host: host
                },
                perm: false,
                timeout: 30
            })
        }
    }
    const ret = await lightningService.addInvoice({ memo, value })
    return ret
}

const nstOpenChannel = async (args) => {
    const { node_pubkey, host, amount } = args
    const lightningService = getLightningService();

    const hadConnect = await isConnectPeer({ node_pubkey });
    if (!hadConnect) {
        await lightningService.connectPeer({
            addr: {
                pubkey: node_pubkey,
                host: host
            },
            perm: false,
            timeout: 30
        })
    }

    const ret = await lightningService.openChannelSync({
        node_pubkey: node_pubkey,
        local_funding_amount: amount
    })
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

const registerNode = async () => {
    try {
        console.log('start register node')
        const walletService = getWalletService();
        const callRegiste = async () => {
            const lightningService = getLightningService();
            const user = fs.existsSync(lndConfigFilePath) ? JSON.parse(fs.readFileSync(lndConfigFilePath, 'utf8')) : null
            const refInfo = await lightningService.getInfo();
            const nodepubkey = refInfo?.identity_pubkey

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
                console.log('resite err', e.message)
            })

            if (registerRet?.code === 0) {
                user.registe = true
                user.pubkey = nodepubkey
                fs.writeFileSync(lndConfigFilePath, JSON.stringify(user, null, 2));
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
                console.log(`🚀Current walletState:${walletState?.state},start register--${dayjs().format('YYYY-MM-DD HH:mm:ss')}`)
                registerRet = await callRegiste();
                if (!registerRet) {
                    console.log(`register node fail,will retry after 5s.`)
                    await sleep(2000);
                    continue;
                } else {
                    console.log(`register node success`, registerRet)
                    break;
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
        console.log(`Register node err--->`, e.message)
        return e.message
    }

}

const resiterNodeLoop = async () => {
    clearInterval(global.registeNodeTimer);
    global.registeNodeTimer = setInterval(async () => {
        const registeRet = await registerNode()
        if (registeRet?.code !== 0) {
            console.log(`Register node err--->,will retry after 1 min`, registeRet?.message)
        } else {
            console.log(`Register node success---> will retry after 1 min`)
        }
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
    const { password } = args
    if (!password) {
        throw new Error('Password is null.')
    }
    const passwordToStr = password?.toString()
    if (passwordToStr && passwordToStr.length !== 8) {
        throw new Error('Password length must be 8.')
    }
    const { lndConfigFilePath, macaroonPath } = getConfigFilePath()
    if (fs.existsSync(macaroonPath)) {
        throw new Error('You have already initialized.')
    }
    if (!fs.existsSync(lndConfigFilePath)) {
        throw new Error('Please call initOwner first.')
    }
    await wrapperInitWallet({
        wallet_password: passwordToStr
    })
    //console.log('Init wallet success,will register node async')
    const registeRet = await registerNode();
    if (registeRet?.code !== 0) {
        throw new Error('Register node failed.')
    }
    //resiterNodeLoop();
    return registeRet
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
    resiterNodeLoop
}