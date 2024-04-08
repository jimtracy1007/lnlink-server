
const getlndInstance = require('../lnd/instance');
const getWalletInstance = require('../walletUnlocker/instance');
const bitcoin = require('../../utils/mempool')
let lndInstance = null;
let lightningService = null;
let walletInstance = null;
let walletUnlockerService = null;
let walletStateService = null;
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
const getNSTNodeInfo = async () => {
    const lndconfig = require('../../files/lndconfig.json');
    const lightningService = getLightningService();
    const nodeinfo = await lightningService.getInfo().catch(e => {
        return null
    })
    const walletService = getWalletService();
    const state = await walletService.walletStateService.getState()
    const balance = await lightningService.walletBalance().catch(e => {
        return 0
    })
    const data = {
        pubkey: nodeinfo?.identity_pubkey,
        name: nodeinfo?.alias,
        status: state,
        owner: lndconfig?.wrapperOwner,
        balance: balance
    }
    return data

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
        const channleDetail = await bitcoin?.lightning?.getChannel({ id: channel.chan_id }).catch(e => {
            return null
        })
        obj.closingDate = channleDetail?.closing_date ? new Date(channleDetail?.created).getTime() / 1000 : null;
        return obj
    })
    const channelList = await Promise.all(channelPromises)
    return channelList
}
const getNSTChannelList = async () => {
    const lightningService = getLightningService();
    const channelListRet = await lightningService.listChannels({});
    //console.log("🚀 ~ getNSTOpenChannelList ~ channelListRet:", channelListRet)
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
        const channleDetail = await bitcoin?.lightning?.getChannel({ id: channel.chan_id }).catch(e => {

        })
        obj.createTime = channleDetail?.created ? new Date(channleDetail?.created).getTime() / 1000 : null;
        return obj
    })
    const channelList = await Promise.all(channelPromises).catch(e => {
        return []
    })

    const channelPendingListRet = await lightningService.pendingChannels({});
    const closedChannelList = await getNSTClosedChannelList();
    return {
        openChannelList: channelList,
        pendingChannelList: channelPendingListRet,
        closedChannelList
    }
}
const getNSTPendingChannelList = async () => {
    const lightningService = getLightningService();
    const channelPendingListRet = await lightningService.pendingChannels({});
    return channelPendingListRet
}

const send = async (args) => {
    const { invoice } = args
    const lightningService = getLightningService();
    const ret = await lightningService.sendPaymentSync({ payment_request: invoice })
    return ret
}
const receive = async (args) => {
    const { memo, value } = args
    const lightningService = getLightningService();
    const ret = await lightningService.addInvoice({ memo, value })
    return ret
}

const nstOpenChannel = async () => {

}

module.exports = {
    send,
    receive,
    getNSTNodeInfo,
    getNSTChannelList,
    getNSTPendingChannelList,
    getNSTClosedChannelList,
    nstOpenChannel
}