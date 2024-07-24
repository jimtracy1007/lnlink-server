const { db } = require('../../utils/sqliteDb.js');
const { EVENT_HANDLE_STATUS } = require('../../constants/index.js');
const dayjs = require('dayjs');
/* 

CREATE TABLE "nostrevents" (
  "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
  "eventId" TEXT,
  "content" TEXT,
  "from" TEXT,
  "to" TEXT,
  "kind" INTEGER, 
  "tags" TEXT, 
  "create_at" INTEGER,
  "replay_eventId" TEXT,
  "replay_err" TEXT,
  "status" INTEGER DEFAULT (0),
  "create_time" integer DEFAULT CURRENT_TIMESTAMP,
  "replay_time" integer);
*/
const insertEvent = async (event) => {
    const { kind, created_at, tags, content, pubkey, id } = event;
    const to = tags?.find(item => item[0] === 'p')?.[1]
    const ret = await db.insert('insert into "nostrevents" (eventId,content,kind,created_at,tags,`from`,`to`) values (?,?,?,?,?,?,?)', [id, content, kind, created_at, JSON.stringify(tags), pubkey, to]);
    return ret?.changes || 0;
}
const updateEvent = async (id, { replayEventId, status, replayErr }) => {
    let updateSql = '';
    let args = []
    if (replayEventId) {
        updateSql = 'update "nostrevents" set replay_eventId=?,status=?,replay_time=? where id = ?';
        args = [replayEventId, status, Date.now(), id]
    } else if (replayErr) {
        updateSql = 'update "nostrevents" set replay_err = ?,status=?,replay_time=? where id = ?';
        args = [replayErr, status, Date.now(), id]
    } else {
        updateSql = 'update "nostrevents" set status=? where id = ?';
        args = [status, id]
    }
    const ret = await db.update(updateSql, args);
    return ret?.changes || 0;
}
const getUnReplayEvents = async (limit = 5) => {
    const ret = await db.getAll(`select * from "nostrevents" where status = ${EVENT_HANDLE_STATUS.NO_HANDLE} limit ${limit}`);
    return ret
}
const insertNWC = async ({ pubkey, sk, relay }) => {
    const ret = await db.insert('insert into "nwcsks" (pubkey, sk,relay) values (?,?,?)', [pubkey, sk, relay]);
    return ret?.changes || 0;
}
const getNWCList = async () => {
    const ret = await db.getAll(`select id,name,pubkey,sk,node_pubkey,relay,account_type, social_id, auth_limit, permissions, expire_time,create_time,status from "lnlink_users"`);
    return ret
}

const getLnlinkUser = async ({ social_id, pubkey, includeExpired = false }) => {
    const now = dayjs().unix();
    if (!social_id && !pubkey) {
        throw new Error('social_id or pubkey is required.')
    }
    let filter = social_id ? `social_id = '${social_id}'` : `pubkey = '${pubkey}'`
    if (!includeExpired) {
        filter += ` and expire_time > ${now} `
    }
    const ret = await db.get(`select id,name,pubkey,sk,node_pubkey,relay,account_type, social_id, auth_limit, permissions, expire_time,create_time,status from "lnlink_users" where ${filter}`);
    return ret;
}
const insertLnlinkUser = async ({ name, pubkey, sk, node_pubkey, relay, account_type, social_id, auth_limit, permissions, expire_time }) => {
    const ret = await db.insert('insert into "lnlink_users" (name,pubkey, sk,node_pubkey,relay,account_type,social_id,auth_limit,permissions,expire_time) values (?,?,?,?,?,?,?,?,?,?)', [name, pubkey, sk, node_pubkey, relay, account_type, social_id, auth_limit, permissions, expire_time]);
    return ret?.changes || 0;
}
const getLnLinkUserListByPage = async ({ page = 1, pageSize = 20 }) => {
    const count = await db.get(`select count(*) as total from "lnlink_users"`);
    const list = await db.getAll(`select id,name,pubkey,sk,node_pubkey,relay,account_type, social_id, auth_limit, permissions, expire_time,create_time,status from "lnlink_users"  limit ${pageSize} offset ${(page - 1) * pageSize}`);
    return {
        total: count.total,
        list: list
    };
}
const updateLnlinkUser = async ({ id, status }) => {
    const ret = await db.update('update "lnlink_users" set status=? where id = ?', [status, id]);
    return ret?.changes || 0;
}


const getPendingChannel = async (channelId) => {
    let sql = `select id,channel_id,capacity,local_fund_key,remote_fund_key,fund_addr,txid,tx_index,created_time,status from "fundingchannels"`;
    if (!channelId) {
        sql += ' where status = 0 or status = 1';
    } else {
        sql += ` where channel_id = '${channelId}'`;
    }
    const ret = await db.get(sql);
    return ret;
}

const insertFundingChannel = async ({ channel_id, capacity, local_fund_key, remote_fund_key, fund_addr }) => {
    const ret = await db.insert(`insert into "fundingchannels" (channel_id,capacity,local_fund_key,remote_fund_key,fund_addr) values (?,?,?,?,?)`, [channel_id, capacity, local_fund_key, remote_fund_key, fund_addr]);
    return ret?.changes || 0;
}

const updateFundingChannel = async ({ channel_id, status, txid, txIndex, channelPoint }) => {
    let updateSql = '';
    updateSql = 'update "fundingchannels" set ';
    let args = []
    if (txid) {
        updateSql += 'txid=?,tx_index=?,';
        args = args.concat([txid, txIndex])
    }
    if (channelPoint) {
        updateSql += 'channel_point=?,';
        args = args.concat([channelPoint])
    }
    if (status) {
        updateSql += 'status=?';
        args = args.concat([status])
    }
    updateSql += ' where channel_id = ?';
    args = args.concat([channel_id])
    const ret = await db.update(updateSql, args);
    return ret?.changes || 0;
}

module.exports = {
    insertEvent,
    updateEvent,
    getUnReplayEvents,
    insertNWC,
    getNWCList,
    getPendingChannel,
    insertFundingChannel,
    updateFundingChannel,
    getLnLinkUserListByPage,
    getLnlinkUser,
    insertLnlinkUser,
    updateLnlinkUser
}
