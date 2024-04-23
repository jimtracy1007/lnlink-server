// const lndInstance = require('../lnd/instance.js');

const path = require('path')
const fs = require('fs');
const getWalletInstance = require('../walletUnlocker/instance.js')
const getlndInstance = require('../lnd/instance.js');
const { WALLET_STATE } = require('../../constants/index.js');
const { getConfigFilePath } = require('../../utils/index.js')
const { send, receive, getNSTNodeInfo, getNSTChannelList, getNSTPendingChannelList, getNSTClosedChannelList, nstOpenChannel, getNSTNodeConfig, wrapperInitWallet, nstInitWallet } = require('./nostrAssetsService.js')
let lightningService = null;
let lndInstance = null;
let walletUnlockerService = null
let walletStateService = null
const { macaroonPath } = getConfigFilePath()

const getWalletUnlockService = () => {
    if (walletUnlockerService) {
        return walletUnlockerService
    }
    walletUnlockerService = getWalletInstance().getWalletUnlockerService()
    return walletUnlockerService
}
const getWalletStateService = () => {
    if (walletStateService) {
        return walletStateService
    }
    walletStateService = getWalletInstance().getStateService()
    return walletStateService
}

const wrapperState = async () => {
    const ret = await getWalletStateService().getState()
    return ret?.state !== undefined ? WALLET_STATE[ret.state] : 'GetState error. Please try again later'
}
const checkWallet = async () => {
    const ret = await getWalletStateService().getState()
    if (!Number(ret?.state)) {
        throw new Error('You need to initwallet first.')
    }
    if (!lndInstance) {
        lndInstance = getlndInstance();
        lightningService = lndInstance.getLightningService();
    }
}
const withCheckWallet = (method) => {
    return async (...args) => {
        await checkWallet()
        return await method(...args)
    }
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

/* const wrapperInitWallet = async (args) => {
    const { wallet_password } = args
    const genSeedRet = await getWalletUnlockService().genSeed({
    }).catch(e => {
        console.log('🚀-->', e.message)
    })
    const ret = await getWalletUnlockService().initWallet({
        wallet_password: Buffer.from(wallet_password),
        cipher_seed_mnemonic: genSeedRet?.cipher_seed_mnemonic,
        stateless_init: true
    })
    if (ret?.admin_macaroon) {
        fs.writeFileSync(macaroonPath, ret.admin_macaroon, { flag: 'w' })

    }
    return ret


} */

const wrapperStop = async () => {
    await lightningService.stopDaemon()
    lndInstance = null;
    lightningService = null;
    return { msg: 'Stop success. You can run lnd unlock to unlock an existing wallet,or lnd changepassword to change password of an existing wallet' }
}

const wrapperUnlock = async (args) => {
    const { wallet_password } = args
    const retChangePassword = await getWalletUnlockService().changePassword({
        current_password: Buffer.from(wallet_password),
        new_password: Buffer.from(wallet_password),
        stateless_init: process.env.DEBUG == 'true' ? false : true
    })
    if (retChangePassword?.admin_macaroon) {
        fs.writeFileSync(macaroonPath, retChangePassword.admin_macaroon, { flag: 'w' })
        lndInstance = getlndInstance();
        lightningService = lndInstance.getLightningService();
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
    const ret = await getWalletUnlockService().changePassword({
        current_password: Buffer.from(current_password),
        new_password: Buffer.from(new_password)
    })
    if (ret?.admin_macaroon) {
        fs.writeFileSync(macaroonPath, ret.admin_macaroon, { flag: 'w' })
        lndInstance = getlndInstance();
        lightningService = lndInstance.getLightningService();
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
        initwallet: async () => {
            return {
                method: wrapperInitWallet,
                argNames: ['wallet_password'],
                readonly: false
            }
        },
        unlock: async () => {
            return {
                method: wrapperUnlock,
                argNames: ['wallet_password'],
                readonly: false
            }
        },
        changepassword: async () => {
            return {
                method: wrapperChangePasword,
                argNames: ['current_password', 'new_password'],
                readonly: false
            }
        },
        walletstate: async () => {
            return {
                method: wrapperState,
                argNames: [],
                readonly: true
            }
        },
        stop: withCheckWallet(() => {
            return {
                method: wrapperStop,
                argNames: [],
                readonly: false
            }
        }),
        getinfo: withCheckWallet(() => {
            return {
                method: lightningService.getInfo,
                argNames: [],
                readonly: true
            }
        }),
        getchaninfo: withCheckWallet(() => {
            return {
                method: lightningService.getChanInfo,
                argNames: ['chan_id'],
                readonly: true
            }
        }),

        lookupinvoice: withCheckWallet(() => {
            return {
                method: lightningService.lookupInvoice,
                argNames: ['r_hash'],
                readonly: true
            }
        }),
        listinvoices: withCheckWallet(() => {
            return {
                method: lightningService.listInvoices,
                argNames: ['pending_only', 'index_offset', 'num_max_invoices', 'reversed', 'creation_date_start', 'creation_date_end'],
                readonly: true
            }
        }),

        listpayments: withCheckWallet(() => {
            return {
                method: lightningService.listPayments,
                argNames: ['include_incomplete', 'index_offset', 'max_payments', 'reversed', 'count_total_payments', 'creation_date_start'],
                readonly: true
            }
        }),
        channelbalance: withCheckWallet(() => {
            return {
                method: lightningService.channelBalance,
                argNames: [],
                readonly: true
            }
        }),
        walletbalance: withCheckWallet(() => {
            return {
                method: lightningService.walletBalance,
                argNames: [],
                readonly: true
            }
        }),
        pendingchannels: withCheckWallet(() => {
            return {
                method: lightningService.pendingChannels,
                argNames: ['include_raw_tx'],
                readonly: true
            }
        }),
        newaddress: withCheckWallet(() => {
            return {
                method: lightningService.newAddress,
                argNames: ['type'],
                readonly: true
            }
        }),

        addinvoice: withCheckWallet(() => {
            return {
                method: lightningService.addInvoice,
                argNames: ['invoice'],
                readonly: true
            }
        }),
        decodepayreq: withCheckWallet(() => {
            return {
                method: lightningService.decodePayReq,
                argNames: ['pay_req'],
                readonly: true
            }
        }),
        sendpayment: withCheckWallet(() => {
            return {
                method: lightningService.sendPaymentSync,
                argNames: ['payment_request'],
                readonly: false
            }
        }),
        openchannel: withCheckWallet(() => {
            return {
                method: lightningService.openChannelSync,
                argNames: ['node_pubkey', 'local_funding_amount', 'push_sat', 'private', 'min_htlc_msat', 'remote_csv_delay', 'min_confs', 'spend_unconfirmed', 'close_address'],
                readonly: false
            }
        }),
        closechannel: withCheckWallet(() => {
            return {
                method: lightningService.closeChannel,
                argNames: ['channel_point_str', 'force', 'no_wait', 'delivery_address', 'sat_per_vbyte'],
                readonly: false
            }
        }),
        batchopenchannel: withCheckWallet(() => {
            return {
                method: lightningService.batchOpenChannel,
                argNames: ['channels', 'spend_unconfirmed', 'target_conf', 'min_confs', 'sat_per_vbyte', 'label'],
                readonly: false
            }
        }),
        bakemacarnoon: withCheckWallet(() => {
            return {
                method: lightningService.bakeMacaroon,
                argNames: ['permissions', 'root_key_id', 'allow_external_permissions'],
                readonly: false
            }
        }),
        listpermissions: withCheckWallet(() => {
            return {
                method: lightningService.listPermissions,
                argNames: [],
                readonly: true
            }
        }),
        listchannels: withCheckWallet(() => {
            return {
                method: lightningService.listChannels,
                argNames: [],
                readonly: true
            }
        }),
        listpeers: withCheckWallet(() => {
            return {
                method: lightningService.listPeers,
                argNames: [],
                readonly: true
            }
        }),
        connectpeer: withCheckWallet(() => {
            return {
                method: wrapperConnectPeer,
                argNames: ['pubkey', 'host', 'perm', 'timeout'],
                readonly: false
            }
        }),
        getnodeinfo: withCheckWallet(() => {

            return {
                method: lightningService.getNodeInfo,
                argNames: ['pub_key'],
                readonly: true
            }
        }),

        // send to nostrassets
        send: withCheckWallet(() => {
            return {
                method: send,
                argNames: ['invoice'],
                readonly: false
            }
        }),
        // receive from nostrassets
        receive: withCheckWallet(() => {
            return {
                method: receive,
                argNames: ['memo', 'value'],
                readonly: false
            }
        }),
        getnstinfo: async () => {
            return {
                method: getNSTNodeInfo,
                argNames: [],
                readonly: true
            }
        },
        getnstchannels: async () => {
            return {
                method: getNSTChannelList,
                argNames: [],
                readonly: true
            }
        },
        getnstpendingchannels: async () => {
            return {
                method: getNSTPendingChannelList,
                argNames: [],
                readonly: true
            }
        },
        getnstclosedchannels: async () => {
            return {
                method: getNSTClosedChannelList,
                argNames: [],
                readonly: true
            }
        },
        nstopenchannel: async () => {
            return {
                method: nstOpenChannel,
                argNames: ['host', 'node_pubkey', 'local_funding_amount', 'push_sat', 'private', 'close_address'],
                readonly: false
            }
        },
        nstnodeconfig: async () => {
            return {
                method: getNSTNodeConfig,
                argNames: [],
                readonly: true
            }
        },
        nstinitwallet: async () => {
            return {
                method: nstInitWallet,
                argNames: [],
                readonly: false
            }
        }


    }
}
module.exports = {
    lndMathodMap,
    walletState: wrapperState,
    initWallet: wrapperInitWallet
};
