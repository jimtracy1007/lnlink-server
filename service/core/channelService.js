const bitcoin = require('bitcoinjs-lib')
const { ECPairFactory } = require('ecpair');
const ecc = require('tiny-secp256k1');
const ECPair = ECPairFactory(ecc);
const crypto = require('crypto');
const fs = require('fs');
const { nip19 } = require('nostr-tools')
const { getLightningService, getWalletKitService } = require('../lnd/instance');
const { base64ToHex, sleep, getMempoolBaseUrl, getConfigFilePath, convertHexObjToBase64Obj, hexToBase64 } = require('../../utils/index')
//const { callApi } = require('./tempApi')
const { execSendMessageAndReturn } = require('../../utils/nostrPool.js');
const Client = require('bitcoin-core');
const dayjs = require('dayjs');
const { getNSTNodeInfo } = require('./nostrAssetsService.js')
const { getPendingChannel, insertFundingChannel, updateFundingChannel } = require('../db/lndSqliteService')
const bobLnd = require('./bob.local.js')
const { FUNDING_CHANNEL_STATUS } = require('../../constants/index')
const wrapperCache = require('../../utils/nodeCache.js')
const Decimal = require('decimal.js')
const NETWORK = process.env.NETWORK

async function deriveFundingKey({ key_family, key_index }) {
    const walletKitService = getWalletKitService();
    const { lndConfigFilePath } = getConfigFilePath()
    const user = fs.existsSync(lndConfigFilePath) ? JSON.parse(fs.readFileSync(lndConfigFilePath, 'utf8')) : null
    let requestBody = {
        key_family: key_family,
        key_index: key_index
    };
    let localResponse = await walletKitService.deriveKey(requestBody);
    //console.log("🚀 ~ deriveFundingKey ~ localResponse:", localResponse)

    if (localResponse.error) {
        throw new Error(`${localResponse.error.error}`)
    }
    let remoteResponse = null;

    if (NETWORK === 'regtest') {
        const walletKitService = bobLnd.getWalletKitService();
        remoteResponse = await walletKitService.deriveKey(requestBody)
        //console.log("🚀 ~ deriveFundingKey ~ remoteResponse:", remoteResponse)
        if (remoteResponse.error) {
            throw new Error(`${remoteResponse.error.error}`)
        }
        // const ret = await callApi(requestBody);
        // remoteResponse = ret.data
        // remoteResponse.hex_key_bytes = base64ToHex(remoteResponse.raw_key_bytes);
    } else {
        console.log('get remote fund key from nostr')
        const sendTo = nip19.decode(user.resiteRobot).data;
        const sk = user.wrappersk
        const from = user.wrapperNostrAddr
        const remoteRet = await execSendMessageAndReturn({
            message: 'fundkey',
            sendToNostrAddress: sendTo,
            robotPrivatekey: sk,
            kind: 4,
            from: nip19.decode(from).data
        })

        if (remoteRet.code === 0) {
            remoteResponse = {
                hex_key_bytes: remoteRet.data,
                key_loc: { key_family: 0, key_index: 0 }
            }
        }
    }

    let localFundKey = localResponse;
    localFundKey.hex_key_bytes = localFundKey.raw_key_bytes;

    let remoteFundKey = remoteResponse;
    remoteFundKey.hex_key_bytes = remoteFundKey.raw_key_bytes;

    return { localFundKey, remoteFundKey };
}
function geneP2WSH(key1, key2, network) {
    let pubkey1 = ECPair.fromPublicKey(Buffer.from(key1, 'hex'), { network });
    let pubkey2 = ECPair.fromPublicKey(Buffer.from(key2, 'hex'), { network });
    // order pubkey1 and pubkey2
    if (pubkey1.publicKey.toString('hex') > pubkey2.publicKey.toString('hex')) {
        let temp = pubkey1;
        pubkey1 = pubkey2;
        pubkey2 = temp;
    }
    let p2ms = bitcoin.payments.p2ms({ m: 2, pubkeys: [pubkey1.publicKey, pubkey2.publicKey], network })
    const p2wsh = bitcoin.payments.p2wsh({ redeem: p2ms, network })
    console.info(`p2wsh address: ${p2wsh.address}`);
    return {
        address: p2wsh.address,
        redeemScript: p2ms.output.toString('hex')
    };
}


async function getAddressUTXO(address) {
    const baseURl = getMempoolBaseUrl();
    const url = `${baseURl}/address/${address}/utxo`;
    const ret = await axios.get(url);
    const data = ret?.data || [];
    const confirmed = data.filter(item => item.status.confirmed === true);
    return confirmed;
}
async function buildFundingShim(tx, chanSize, localFundKey, remoteFundKey, channelId) {

    let thawHeight = 100;
    let musig2 = false;
    let chanPoint = {
        output_index: tx.index,
        funding_txid_str: tx.txid
    }

    const getChaPointShim = (local, remote) => {
        let chanPointShim = {
            amt: chanSize,
            chan_point: chanPoint,
            local_key: {
                raw_key_bytes: hexToBase64(local.hex_key_bytes),
                key_loc: {
                    key_family: local.key_loc.key_family,
                    key_index: local.key_loc.key_index,
                },
            },
            remote_key: hexToBase64(remote.hex_key_bytes),
            pending_chan_id: hexToBase64(channelId),
            thaw_height: thawHeight,
            musig2: musig2,
        }
        return chanPointShim
    }
    const chanPointShim = getChaPointShim(localFundKey, remoteFundKey)
    const remoteChanPointShim = getChaPointShim(remoteFundKey, localFundKey)
    //const lightningService = getLightningService();
    const bobLightningService = bobLnd.getLightningService()

    const fundingStateStepRet = await bobLightningService.fundingStateStep({
        shim_register: {
            chan_point_shim: remoteChanPointShim
        }
    }).catch(e => {
        console.log('fundingStateStep err--->', e.message)
    })
    console.log('fundingStateStep ret--->', fundingStateStepRet)

    let fundingShim = {
        chan_point_shim: chanPointShim,
    }

    return { fundingShim };
}
async function openChannel(channelId) {
    const pendingChannel = await getPendingChannel(channelId);
    if (!pendingChannel) {
        console.error(`Error: Channel ${channelId} not found.`);
    } else {
        const { local_fund_key, remote_fund_key, txid, tx_index, capacity } = pendingChannel
        const localFundKey = JSON.parse(local_fund_key)
        const remoteFundKey = JSON.parse(remote_fund_key)
        const { fundingShim } = await buildFundingShim({ txid, index: tx_index }, capacity, localFundKey, remoteFundKey, channelId);
        const NODE_PUBKEY = process.env.NOSTR_NODE_NPUBKEY
        const lightningService = getLightningService();
        //console.log('NODE_PUBKEY', NODE_PUBKEY, NODE_PUBKEY.length)
        const promiseOpenChannel = new Promise((resolve, reject) => {
            let call = lightningService.openChannel({
                node_pubkey: hexToBase64(NODE_PUBKEY),
                funding_shim: fundingShim,
                local_funding_amount: capacity,
                target_conf: 1,
                min_confs: 1,
                base_fee: 0,
                use_base_fee: true
            })
            let endResponse = null
            let status = null
            call.on('data', function (response) {
                endResponse = response

            });
            call.on('status', function (status) {
                // The current status of the stream.
                console.log('status', status)
                status = status
            });
            call.on('end', function () {
                console.log('end')
                resolve({
                    status: status,
                    response: endResponse
                })
            });
            call.on('error', function (err) {
                reject(err)
            });
        });
        const openResult = await promiseOpenChannel.catch(e => {
            console.log('async open channel err=>', e.message)
            if (e.message) {
                updateFundingChannel({
                    channel_id: channelId,
                    status: FUNDING_CHANNEL_STATUS.OPEN_CHANNEL_ERR,
                })
            }
        })
        //console.log("🚀 ~ openChannel ~ ret:", openResult)
        if (openResult?.response?.pending_chan_id) {
            const ret = openResult?.response
            const channelPoint = ret?.chan_open?.channel_point
            const channelPointStr = `${Buffer.from(channelPoint?.funding_txid_bytes).toString('hex')}:${channelPoint?.output_index}`
            const updateRet = await updateFundingChannel({
                channel_id: channelId,
                channelPoint: channelPointStr,
                status: FUNDING_CHANNEL_STATUS.OPEN_CHANNEL_COMPLETE,
            })
            if (updateRet) {
                console.info(`Update Fundingchannel ${channelId} success.channelPointStr:${channelPointStr}`)
            }
        }

    }
}

async function getAndCheckAddressAmount({ address, capacity, channelId, status }) {
    const SLEEP_TIME = 6000;
    const NETWORK = process.env.NETWORK
    if (NETWORK === 'regtest') {
        const client = new Client({
            network: NETWORK,
            username: process.env.BIT_CORE_RPC_USER,
            password: process.env.BIT_CORE_RPC_PASS,
            host: process.env.BIT_CORE_RPC_HOST,
            port: process.env.BIT_CORE_RPC_PORT
        });

        while (true) {
            try {
                if (wrapperCache.get('cancelLoopCheckFundingShimChannel')) {
                    break;
                }
                // reget pendingFundingchannel
                if (status === FUNDING_CHANNEL_STATUS.PAYMENT_COMPLETE) {
                    await openChannel(channelId)
                    break;
                } else {

                    const currentBlockCount = await client.command('getblockcount');
                    console.log('address currentBlockCount-->', address, currentBlockCount)
                    const result = await client.command('scantxoutset', 'start', [{ 'desc': `addr(${address})`, 'start_height': currentBlockCount }]);
                    const unspentOutputs = result.unspents;
                    //console.log("🚀 ~ getAndCheckAddressAmount ~ unspentOutputs:", unspentOutputs)
                    const matchOutput = unspentOutputs.find(item => Decimal.mul(item.amount, 1e8).eq(new Decimal(capacity)) && item.height + 5 >= result.height);
                    console.log("🚀 ~ getAndCheckAddressAmount ~ matchOutput:", matchOutput)
                    if (matchOutput) {
                        console.log(`Address ${address} has received at least ${capacity} satoshis.will openChannel`);
                        // callOpenChannel
                        let err = null

                        const txid = matchOutput.txid;

                        const rawTx = await client.command('getrawtransaction', txid);

                        const decodedTx = await client.command('decoderawtransaction', rawTx);
                        const index = decodedTx?.vout?.find(item => item.scriptPubKey.address === address)?.n

                        const updateRet = await updateFundingChannel({
                            channel_id: channelId,
                            status: FUNDING_CHANNEL_STATUS.PAYMENT_COMPLETE,
                            txid: txid,
                            txIndex: index
                        })

                        if (updateRet) {
                            console.log(`Update funding channel ${channelId} status to ${FUNDING_CHANNEL_STATUS.PAYMENT_COMPLETE} success`);

                            await openChannel(channelId)
                        }

                        if (err) {
                            await sleep(SLEEP_TIME);
                            continue;
                        }
                        break;
                    } else {
                        console.log(`Address ${address} has not received at least ${capacity} satoshis.${dayjs().format('YYYY-MM-DD HH:mm:ss')}`);
                        //check if has pendingChannels
                        const pendingChannel = await getPendingChannel(channelId);
                        if (!pendingChannel) {
                            break;
                        }
                    }
                }
                await sleep(SLEEP_TIME)
            } catch (e) {
                console.error(`GetAndCheckAddressAmount Error:${e.message}`)
                await sleep(SLEEP_TIME)
                continue;
            }

        }
    } else {
        while (true) {
            try {
                if (wrapperCache.get('cancelLoopCheckFundingShimChannel')) {
                    break;
                }
                if (status === FUNDING_CHANNEL_STATUS.PAYMENT_COMPLETE) {
                    await openChannel(channelId)
                    break;
                } else {

                    const unspentOutputs = await getAddressUTXO(address);
                    const matchOutput = unspentOutputs.find(item => item.value >= capacity);

                    if (matchOutput) {
                        console.log(`Address ${address} has received at least ${capacity} satoshis.will openChannel`);
                        // callOpenChannel
                        let err = null

                        const txid = matchOutput.txid

                        const index = matchOutput.vout

                        const updateRet = await updateFundingChannel({
                            channel_id: channelId,
                            status: FUNDING_CHANNEL_STATUS.PAYMENT_COMPLETE,
                            txid: txid,
                            txIndex: index
                        })
                        console.log('updateRet--->', updateRet)
                        if (updateRet) {
                            console.log(`Update funding channel ${channelId} status to ${FUNDING_CHANNEL_STATUS.PAYMENT_COMPLETE} success`);

                            await openChannel(channelId)

                        }

                        if (err) {
                            await sleep(SLEEP_TIME);
                            continue;
                        }
                        break;
                    } else {
                        console.log(`Address ${address} has not received at least ${capacity} satoshis.${dayjs().format('YYYY-MM-DD HH:mm:ss')}`);
                        //check if has pendingChannels
                        const pendingChannel = await getPendingChannel(channelId);
                        if (!pendingChannel) {
                            break;
                        }
                    }
                }
                await sleep(SLEEP_TIME)
            } catch (e) {
                console.error(`GetAndCheckAddressAmount Error:${e.message}`)
                await sleep(SLEEP_TIME)
                continue;
            }

        }
    }

}

const getChannelDepositAddr = async (args) => {
    const { capacity, withinfo } = args
    const fundingChannel = await getPendingChannel();
    let ret = null

    if (!fundingChannel) {
        const { localFundKey, remoteFundKey } = await deriveFundingKey({
            key_family: 999,
            key_index: 101
        });
        const pendingChainId = Buffer.from(crypto.randomBytes(32)).toString('hex');

        const { address } = geneP2WSH(localFundKey.hex_key_bytes, remoteFundKey.hex_key_bytes, bitcoin.networks[NETWORK]);
        const insertRet = await insertFundingChannel({
            channel_id: pendingChainId,
            capacity,
            local_fund_key: JSON.stringify(localFundKey),
            remote_fund_key: JSON.stringify(remoteFundKey),
            fund_addr: address
        })
        if (!insertRet) {
            throw new Error(`Init Fundingchannel Error.`)
        }
        ret = {
            address: address,
        }

    } else {
        const err = 'You have unpaid channel, please complete payment first.'
        //throw new Error(err)
        ret = {
            address: fundingChannel.fund_addr,
            msg: err
        }
    }

    if (withinfo) {
        const nodeinfo = await getNSTNodeInfo();
        ret.nodeInfo = nodeinfo
    }

    return ret

}

const deletePendingPayChannel = async (args) => {
    const { channel_id, withinfo } = args
    const pendingChannel = await getPendingChannel(channel_id);
    if (!pendingChannel) {
        throw new Error(`The channel ${channel_id} is not found`)
    }
    if (pendingChannel.status > FUNDING_CHANNEL_STATUS.PENDING_PAYMENT) {
        throw new Error(`The channel ${channel_id} is not pending payment`)
    }
    await updateFundingChannel({
        channel_id: channel_id,
        status: FUNDING_CHANNEL_STATUS.DELETE
    })
    wrapperCache.set('cancelLoopCheckFundingShimChannel', true)
    let ret = {
        msg: `The channel ${channel_id} has been deleted`
    }
    if (withinfo) {
        const nodeinfo = await getNSTNodeInfo();
        ret.nodeInfo = nodeinfo
    }
    return ret
}
module.exports = {
    getChannelDepositAddr,
    getAndCheckAddressAmount,
    deletePendingPayChannel
}