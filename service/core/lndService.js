// const lndInstance = require('../lnd/instance.js');

// const path = require('path')
// const fs = require('fs');
//const getWalletInstance = require('../walletUnlocker/instance.js')
const { getLightningService, getWalletService } = require('../common/index.js');
//const { WALLET_STATE } = require('../../constants/index.js');
// /const { getConfigFilePath } = require('../../utils/index.js')
const { send, receive, getNSTNodeInfo, getNSTChannelList, getNSTPendingChannelList,
    getNSTClosedChannelList, nstOpenChannel, getNSTNodeConfig, wrapperInitWallet,
    nstInitWallet, nstSendCoins, nstCloseChannel, nstConnectPeer, nstUnlock,
    generateNWCStr, nstGetLoopInfo, nstBakeNode, nstRestoreNode, nstRestoreChannels, nstUnlockForce,
    nstGetLoopInQuote, nstGetLoopOutQuote, nstLoopIn, nstLoopOut
} = require('./nostrAssetsService.js')


// const { getChannelDepositAddr, deletePendingPayChannel } = require('./channelService.js')

//const wrapperCache = require('../../utils/nodeCache.js')

// const getWalletUnlockService = () => {
//     const walletUnlockerService = getWalletInstance().getWalletUnlockerService()
//     return walletUnlockerService
// }
// const getWalletStateService = () => {
//     const walletStateService = getWalletInstance().getStateService()
//     return walletStateService
// }
// const lightningService = () => {
//     return getlndInstance().getLightningService();
// }
// const wrapperState = async () => {
//     const ret = await getWalletStateService().getState()
//     return ret?.state !== undefined ? WALLET_STATE[ret.state] : 'GetState error. Please try again later'
// }
const checkWallet = async () => {
    const { walletStateService } = getWalletService();
    const ret = await walletStateService.getState()
    if (!Number(ret?.state)) {
        throw new Error('You need to initwallet first.')
    }
}
const withCheckWallet = (method) => {
    return async (...args) => {
        await checkWallet()
        return await method(...args)
    }
}

// const wrapperStop = async () => {
//     await lightningService().stopDaemon()
//     return { msg: 'Stop success. You can run lnd unlock to unlock an existing wallet,or lnd changepassword to change password of an existing wallet' }
// }

// const wrapperChangePasword = async (args) => {
//     const { current_password, new_password } = args
//     const ret = await getWalletUnlockService().changePassword({
//         current_password: Buffer.from(current_password),
//         new_password: Buffer.from(new_password)
//     })
//     if (ret?.admin_macaroon) {
//         wrapperCache.set('adminMacaroon', ret.admin_macaroon)
//     }
//     return {
//         ...ret,
//         msg: 'Change password success.'
//     }
// }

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
                method: nstUnlock,
                argNames: ['wallet_password'],
                readonly: false
            }
        },
        unlockforce: async () => {
            return {
                method: nstUnlockForce,
                argNames: ['wallet_password', 'recovery_window'],
                readonly: false
            }
        },
        // changepassword: async () => {
        //     return {
        //         method: wrapperChangePasword,
        //         argNames: ['current_password', 'new_password'],
        //         readonly: false
        //     }
        // },
        // walletstate: async () => {
        //     return {
        //         method: wrapperState,
        //         argNames: [],
        //         readonly: true
        //     }
        // },
        // stop: withCheckWallet(() => {
        //     return {
        //         method: wrapperStop,
        //         argNames: [],
        //         readonly: false
        //     }
        // }),
        // getinfo: withCheckWallet(() => {
        //     return {
        //         method: lightningService().getInfo,
        //         argNames: [],
        //         readonly: true
        //     }
        // }),
        getchaninfo: withCheckWallet(() => {
            return {
                method: getLightningService().getChanInfo,
                argNames: ['chan_id'],
                readonly: true
            }
        }),

        lookupinvoice: withCheckWallet(() => {
            return {
                method: getLightningService().lookupInvoice,
                argNames: ['r_hash'],
                readonly: true
            }
        }),
        listinvoices: withCheckWallet(() => {
            return {
                method: getLightningService().listInvoices,
                argNames: ['pending_only', 'index_offset', 'num_max_invoices', 'reversed', 'creation_date_start', 'creation_date_end'],
                readonly: true
            }
        }),

        listpayments: withCheckWallet(() => {
            return {
                method: getLightningService().listPayments,
                argNames: ['include_incomplete', 'index_offset', 'max_payments', 'reversed', 'count_total_payments', 'creation_date_start'],
                readonly: true
            }
        }),
        channelbalance: withCheckWallet(() => {
            return {
                method: getLightningService().channelBalance,
                argNames: [],
                readonly: true
            }
        }),
        walletbalance: withCheckWallet(() => {
            return {
                method: getLightningService().walletBalance,
                argNames: [],
                readonly: true
            }
        }),
        pendingchannels: withCheckWallet(() => {
            return {
                method: getLightningService().pendingChannels,
                argNames: ['include_raw_tx'],
                readonly: true
            }
        }),
        newaddress: withCheckWallet(() => {
            return {
                method: getLightningService().newAddress,
                argNames: ['type'],
                readonly: true
            }
        }),

        addinvoice: withCheckWallet(() => {
            return {
                method: getLightningService().addInvoice,
                argNames: ['invoice'],
                readonly: true
            }
        }),
        decodepayreq: withCheckWallet(() => {
            return {
                method: getLightningService().decodePayReq,
                argNames: ['pay_req'],
                readonly: true
            }
        }),
        sendpayment: withCheckWallet(() => {
            return {
                method: getLightningService().sendPaymentSync,
                argNames: ['payment_request'],
                readonly: false
            }
        }),
        openchannel: withCheckWallet(() => {
            return {
                method: getLightningService().openChannelSync,
                argNames: ['node_pubkey', 'local_funding_amount', 'push_sat', 'private', 'min_htlc_msat', 'remote_csv_delay', 'min_confs', 'spend_unconfirmed', 'close_address'],
                readonly: false
            }
        }),
        closechannel: withCheckWallet(() => {
            return {
                method: nstCloseChannel,
                argNames: ['channel_point_str', 'force', 'no_wait', 'delivery_address', 'sat_per_vbyte'],
                readonly: false
            }
        }),
        batchopenchannel: withCheckWallet(() => {
            return {
                method: lightningService().batchOpenChannel,
                argNames: ['channels', 'spend_unconfirmed', 'target_conf', 'min_confs', 'sat_per_vbyte', 'label'],
                readonly: false
            }
        }),
        bakemacarnoon: withCheckWallet(() => {
            return {
                method: lightningService().bakeMacaroon,
                argNames: ['permissions', 'root_key_id', 'allow_external_permissions'],
                readonly: false
            }
        }),
        listpermissions: withCheckWallet(() => {
            return {
                method: lightningService().listPermissions,
                argNames: [],
                readonly: true
            }
        }),
        listchannels: withCheckWallet(() => {
            return {
                method: lightningService().listChannels,
                argNames: [],
                readonly: true
            }
        }),
        listpeers: withCheckWallet(() => {
            return {
                method: lightningService().listPeers,
                argNames: [],
                readonly: true
            }
        }),
        connectpeer: withCheckWallet(() => {
            return {
                method: nstConnectPeer,
                argNames: ['pubkey', 'host', 'perm', 'timeout'],
                readonly: false
            }
        }),
        getnodeinfo: withCheckWallet(() => {

            return {
                method: lightningService().getNodeInfo,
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
                argNames: ['host', 'node_pubkey', 'amount', 'push_sat', 'private', 'close_address', 'sat_per_vbyte', 'fund_max'],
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
        },
        nstsendcoins: async () => {
            return {
                method: nstSendCoins,
                argNames: ['addr', 'amount', 'sat_per_vbyte', 'send_all'],
                readonly: false
            }
        },
        nstgetnwcstr: async () => {
            return {
                method: generateNWCStr,
                argNames: [],
                readonly: true
            }
        },
        nstgetloopinfo: async () => {
            return {
                method: nstGetLoopInfo,
                argNames: [],
                readonly: true
            }
        },
        nstgetloopinquote: async () => {
            return {
                method: nstGetLoopInQuote,
                argNames: ['amt'],
                readonly: true
            }
        },
        nstgetloopoutquote: async () => {
            return {
                method: nstGetLoopOutQuote,
                argNames: ['amt'],
                readonly: true
            }
        },
        nstloopin: async () => {
            return {
                method: nstLoopIn,
                argNames: ['amt'],
                readonly: false
            }
        },
        nstloopout: async () => {
            return {
                method: nstLoopIn,
                argNames: ['amt', 'dest'],
                readonly: false
            }
        },
        // nstgetchanneldepositaddr: async () => {
        //     return {
        //         method: getChannelDepositAddr,
        //         argNames: ['capacity'],
        //         readonly: true
        //     }
        // },
        // nstdeletependingpaychannel: async () => {
        //     return {
        //         method: deletePendingPayChannel,
        //         argNames: ['channel_id'],
        //         readonly: false
        //     }

        // },
        nstbakenode: async () => {
            return {
                method: nstBakeNode,
                argNames: [],
                readonly: false
            }

        },
        nstrestorenode: async () => {
            return {
                method: nstRestoreNode,
                argNames: [],
                readonly: false
            }

        },
        nstrestorechannels: async () => {
            return {
                method: nstRestoreChannels,
                argNames: [],
                readonly: false
            }

        }
    }
}
module.exports = {
    lndMathodMap,
};
