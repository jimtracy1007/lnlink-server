const { getLNDConfigJson } = require('../common/index.js');
const { NWC_ACCOUNT_TYPE, EXPIRE_TIME_MAP, AUTH_LIMIT_MAP, NWC_PERMISSIONS } = require('../../constants/index.js');
const { getLnlinkUser, insertLnlinkUser, getLnLinkUserListByPage, updateLnlinkUser } = require('../db/lndSqliteService.js');
const { stringToFixedBytes } = require('../../utils/lnlink.js');
const { nip19, generateSecretKey, getPublicKey } = require('nostr-tools')
const Logger = require('../../log4js.js')
const logger = new Logger('default')

const getLnlinkInfo = async (args) => {
    const permissions = NWC_PERMISSIONS
    const authLimit = Object.keys(AUTH_LIMIT_MAP)
    const expireTime = Object.keys(EXPIRE_TIME_MAP)
    let linkInfo = {}
    const { pubkey } = args;
    if (pubkey) {
        linkInfo = await getLnlinkUser({ pubkey, includeExpired: true });
    }
    return { permissions, authLimit, expireTime, linkInfo }
}
const generateLnlink = async (args) => {
    const { permissions = [], account_type, social_id, auth_limit, expire_time, name } = args;
    if (account_type == NWC_ACCOUNT_TYPE.FLASH && !social_id) {
        throw new Error('SocialId is required for flash account')
    }
    const lndConfig = getLNDConfigJson();
    const { nodeAddr } = lndConfig;
    const p = nip19.decode(nodeAddr).data
    const relay = process.env.OFFICAL_RELAY_URI
    const skBuffer = account_type == NWC_ACCOUNT_TYPE.NORMAL ? generateSecretKey() : stringToFixedBytes(social_id, 32);
    const sk = Buffer.from(skBuffer).toString('hex')
    const pubkey = getPublicKey(sk);
    if (social_id) {
        const ret = await getLnlinkUser({ social_id });
        if (ret) {
            logger.info(`User already exists with this social id ${social_id}`);
            return { connectStr: `nostr+walletconnect://${ret?.node_pubkey}?relay=${ret?.relay}&secret=${ret?.sk}` }
            //throw new Error(`User already exists with this social id ${social_id}`);
        }
    }

    const generateParams = { name, pubkey, sk: sk, relay, node_pubkey: p, account_type: Number(account_type), social_id, auth_limit: AUTH_LIMIT_MAP[auth_limit], permissions: JSON.stringify(permissions), expire_time: EXPIRE_TIME_MAP[expire_time] }

    const retInsert = await insertLnlinkUser(generateParams).catch(e => {
        logger.info(e.message);
        throw new Error(`Get nwc error ${e.message}`);
    });

    if (retInsert !== 1) {
        throw new Error('Get nwc error');
    } else {
        logger.info('insert new nwc success.');
        return { connectStr: `nostr+walletconnect://${p}?relay=${relay}&secret=${sk}` }
    }
}
const getLnlinkUserList = async (args) => {
    const { page = 1, pageSize = 20 } = args;
    const ret = await getLnLinkUserListByPage({ page: page, pageSize });
    return ret
}
const updateLnlinkUserStatus = async (args) => {
    const { id, status, page = 1, pageSize = 20 } = args;
    const updateRet = await updateLnlinkUser({ id, status });
    let ret = { success: updateRet == 1 }
    const list = await getLnLinkUserListByPage({ page: page, pageSize });
    return {
        ...ret,
        list
    }
}
module.exports = {
    generateLnlink,
    getLnlinkInfo,
    getLnlinkUserList,
    updateLnlinkUserStatus
}