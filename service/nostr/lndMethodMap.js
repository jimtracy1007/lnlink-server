// const lndInstance = require('../lnd/instance.js');

const path = require('path')
const fs = require('fs');
const LND = require('../lnd/index.js');
const WalletUnlocker = require('../walletUnlocker/index.js')
const { WALLET_STATE } = require('../../constants/index.js')
let walletUnlocker = null;
let walletUnlockerService = null;
let walletStateService = null;
let lightningService = null;
let lndInstance = null;

const macaroonPath = path.join(__dirname, '../../files/admin.macaroon')
const host = process.env.GRPC_HOST || 'bob-lnd:10009'
const certFilePath = process.env.CERT_FILE_PATH || '/lnd/bob/tls.cert'

if (!walletUnlocker) {
    walletUnlocker = new WalletUnlocker({
        host: host,
        certFilePath: certFilePath
    })
    walletUnlockerService = walletUnlocker.getWalletUnlockerService()
    walletStateService = walletUnlocker.getStateService()
}

const isInitWallet = () => {

    const isExistMacaroon = fs.existsSync(macaroonPath);
    if (!isExistMacaroon) {
        return false
    }
    if (!lndInstance) {
        const macaroonStr = fs.readFileSync(macaroonPath).toString('hex');
        lndInstance = new LND({
            host: host,
            macaroonStr: macaroonStr,
            certFilePath: certFilePath
        })
        lightningService = lndInstance.getLightningService();
    }

    return true
}

const errorCallback = () => {
    return {
        method: async () => {
            return 'You need to execute lnd initwallet first'
        },
        argNames: [],
        readonly: true
    }
}
const wrapperState = async () => {
    const ret = await walletStateService.getState()
    return ret?.state !== undefined ? WALLET_STATE[ret.state] : 'GetState error. Please try again later'
}
const wrapperInitWallet = async (args) => {
    const { wallet_password } = args
    const genSeedRet = await walletUnlockerService.genSeed({
    }).catch(e => {
        console.log('🚀-->', e.message)
    })
    const ret = await walletUnlockerService.initWallet({
        wallet_password: Buffer.from(wallet_password),
        cipher_seed_mnemonic: genSeedRet?.cipher_seed_mnemonic,
    })
    if (ret?.admin_macaroon) {
        fs.writeFileSync(macaroonPath, ret.admin_macaroon, { flag: 'w' })

    }
    return ret


}

const wrapperStop = async () => {
    await lightningService.stopDaemon()
    lndInstance = null;
    lightningService = null;
    return { msg: 'Stop success. You can run lnd unlock to unlock an existing wallet,or lnd changepassword to change password of an existing wallet' }
}

const wrapperUnlock = async (args) => {
    const { wallet_password } = args
    const retChangePassword = await walletUnlockerService.changePassword({
        current_password: Buffer.from(wallet_password),
        new_password: Buffer.from(wallet_password)
    })
    if (retChangePassword?.admin_macaroon) {
        fs.writeFileSync(macaroonPath, retChangePassword.admin_macaroon, { flag: 'w' })
        lndInstance = null;
        lightningService = null;
    }
    /* const ret = await walletUnlockerService.unlockWallet({
        wallet_password: Buffer.from(wallet_password)
    }) */
    return {
        msg: 'Unlock success.'
    }
}

const wrapperChangePasword = async (args) => {
    const { current_password, new_password } = args
    const ret = await walletUnlockerService.changePassword({
        current_password: Buffer.from(current_password),
        new_password: Buffer.from(new_password)
    })
    if (ret?.admin_macaroon) {
        fs.writeFileSync(macaroonPath, ret.admin_macaroon, { flag: 'w' })
        lndInstance = null;
        lightningService = null;
    }
    return {
        ...ret,
        msg: 'Change password success.'
    }
}

const wrapperConnectPeer = async (args) => {
    const { pubkey, host, perm, timeout } = args
    console.log("🚀 ~ wrapperConnectPeer ~ host:", host)
    const ret = await lightningService.connectPeer({
        addr: {
            pubkey: pubkey,
            host: host
        },
        perm: perm || false,
        timeout: timeout || 30
    })
    return ret
}
/* const wrapperOpenChanel = async (args) => {
    const { node_pubkey, local_funding_amount } = args
    console.log("🚀 ~ wrapperOpenChanel ~ node_pubkey:", node_pubkey)
    const retNodeInfo = await lightningService.getNodeInfo({
        pub_key: node_pubkey
    })
    return retNodeInfo
} */
const lndMathodMap = () => {

    return {
        initwallet: () => {
            return {
                method: wrapperInitWallet,
                argNames: ['wallet_password'],
                readonly: false
            }
        },
        unlock: () => {
            return {
                method: wrapperUnlock,
                argNames: ['wallet_password'],
                readonly: false
            }
        },
        changepassword: () => {
            return {
                method: wrapperChangePasword,
                argNames: ['current_password', 'new_password'],
                readonly: false
            }
        },
        walletstate: () => {
            return {
                method: wrapperState,
                argNames: [],
                readonly: true
            }
        },
        stop: () => {
            if (!isInitWallet()) {
                return errorCallback()
            }
            return {
                method: wrapperStop,
                argNames: [],
                readonly: false
            }
        },
        getinfo: () => {
            if (!isInitWallet()) {
                return errorCallback()
            }
            return {
                method: lightningService.getInfo,
                argNames: [],
                readonly: true
            }
        },
        getchaninfo: () => {
            if (!isInitWallet()) {
                return errorCallback()
            }
            return {
                method: lightningService.getChanInfo,
                argNames: ['chan_id'],
                readonly: true
            }
        },

        lookupinvoice: () => {
            if (!isInitWallet()) {
                return errorCallback()
            }
            return {
                method: lightningService.lookupInvoice,
                argNames: ['r_hash'],
                readonly: true
            }
        },
        listinvoices: () => {
            if (!isInitWallet()) {
                return errorCallback()
            }
            return {
                method: lightningService.listInvoices,
                argNames: ['pending_only', 'index_offset', 'num_max_invoices', 'reversed', 'creation_date_start', 'creation_date_end'],
                readonly: true
            }
        },

        listpayments: () => {
            if (!isInitWallet()) {
                return errorCallback()
            }
            return {
                method: lightningService.listPayments,
                argNames: ['include_incomplete', 'index_offset', 'max_payments', 'reversed', 'count_total_payments', 'creation_date_start'],
                readonly: true
            }
        },
        channelbalance: () => {
            if (!isInitWallet()) {
                return errorCallback()
            }
            return {
                method: lightningService.channelBalance,
                argNames: [],
                readonly: true
            }
        },
        walletbalance: () => {
            if (!isInitWallet()) {
                return errorCallback()
            }
            return {
                method: lightningService.walletBalance,
                argNames: [],
                readonly: true
            }
        },
        pendingchannels: () => {
            if (!isInitWallet()) {
                return errorCallback()
            }
            return {
                method: lightningService.pendingChannels,
                argNames: ['include_raw_tx'],
                readonly: true
            }
        },
        newaddress: () => {
            if (!isInitWallet()) {
                return errorCallback()
            }
            return {
                method: lightningService.newAddress,
                argNames: ['type'],
                readonly: true
            }
        },

        addinvoice: () => {
            if (!isInitWallet()) {
                return errorCallback()
            }
            return {
                method: lightningService.addInvoice,
                argNames: ['invoice'],
                readonly: true
            }
        },
        decodepayreq: () => {
            if (!isInitWallet()) {
                return errorCallback()
            }
            return {
                method: lightningService.decodePayReq,
                argNames: ['pay_req'],
                readonly: true
            }
        },
        sendpayment: () => {
            if (!isInitWallet()) {
                return errorCallback()
            }
            return {
                method: lightningService.sendPaymentSync,
                argNames: ['payment_request'],
                readonly: false
            }
        },
        openchannel: () => {
            if (!isInitWallet()) {
                return errorCallback()
            }
            return {
                method: lightningService.openChannelSync,
                argNames: ['node_pubkey', 'local_funding_amount', 'push_sat', 'private', 'min_htlc_msat', 'remote_csv_delay', 'min_confs', 'spend_unconfirmed', 'close_address'],
                readonly: false
            }
        },
        closechannel: () => {
            if (!isInitWallet()) {
                return errorCallback()
            }
            return {
                method: lightningService.closeChannel,
                argNames: ['channel_point_str', 'force', 'no_wait', 'delivery_address'],
                readonly: false
            }
        },
        batchopenchannel: () => {
            if (!isInitWallet()) {
                return errorCallback()
            }
            return {
                method: lightningService.batchOpenChannel,
                argNames: ['channels', 'spend_unconfirmed', 'target_conf', 'min_confs', 'sat_per_vbyte', 'label'],
                readonly: false
            }
        },
        bakemacarnoon: () => {
            if (!isInitWallet()) {
                return errorCallback()
            }
            return {
                method: lightningService.bakeMacaroon,
                argNames: ['permissions', 'root_key_id', 'allow_external_permissions'],
                readonly: false
            }
        },
        listpermissions: () => {
            if (!isInitWallet()) {
                return errorCallback()
            }
            return {
                method: lightningService.listPermissions,
                argNames: [],
                readonly: true
            }
        },
        listpeers: () => {
            if (!isInitWallet()) {
                return errorCallback()
            }
            return {
                method: lightningService.listPeers,
                argNames: [],
                readonly: true
            }
        },
        connectpeer: () => {
            if (!isInitWallet()) {
                return errorCallback()
            }
            return {
                method: wrapperConnectPeer,
                argNames: ['pubkey', 'host', 'perm', 'timeout'],
                readonly: false
            }
        },
        getnodeinfo: () => {
            if (!isInitWallet()) {
                return errorCallback()
            }
            return {
                method: lightningService.getNodeInfo,
                argNames: ['pub_key'],
                readonly: true
            }
        }

    }
}
module.exports = {
    lndMathodMap,
    initWallet: wrapperInitWallet
};
