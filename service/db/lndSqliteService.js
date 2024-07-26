const { db } = require('../../utils/sqliteDb.js');
const { EVENT_HANDLE_STATUS, INVOICE_STATUS, PAYMENT_STATUS } = require('../../constants/index.js');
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

const getLnlinkUser = async ({ social_id, pubkey, include_expired = false }) => {
    const now = dayjs().unix();
    if (!social_id && !pubkey) {
        throw new Error('social_id or pubkey is required.')
    }
    let filter = social_id ? `social_id = '${social_id}'` : `pubkey = '${pubkey}'`
    if (!include_expired) {
        filter += ` and expire_time > ${now} `
    }
    const ret = await db.get(`select id,name,pubkey,sk,node_pubkey,relay,account_type, social_id, auth_limit, permissions, expire_time,create_time,status from "lnlink_users" where ${filter}`);
    return ret;
}
const insertLnlinkUser = async ({ name, pubkey, sk, node_pubkey, relay, account_type, social_id, auth_limit, permissions, expire_time }) => {
    const ret = await db.insert('insert into "lnlink_users" (name,pubkey, sk,node_pubkey,relay,account_type,social_id,auth_limit,permissions,expire_time) values (?,?,?,?,?,?,?,?,?,?)', [name, pubkey, sk, node_pubkey, relay, account_type, social_id, auth_limit, permissions, expire_time]);
    return ret?.changes || 0;
}
const statLnLinkUserData = async () => {
    const totalAuthBudget = await db.get(`select sum(auth_limit) as total from "lnlink_users" `);
    const sql = `
    SELECT 
    COALESCE(SUM(CASE WHEN t.type = 'outgoing' AND t.status < 3 THEN t.amount ELSE 0 END), 0) -
    COALESCE(SUM(CASE WHEN t.type = 'incoming' AND t.status < 2 THEN t.amount ELSE 0 END), 0) AS totalSpentLimit
    FROM 
        lnlink_transactions t
    WHERE 
        t.type IN ('incoming', 'outgoing');
    `
    const budgetSpendRet = await db.get(sql);
    return {
        total_auth_budget: totalAuthBudget.total,
        budget_spent: budgetSpendRet?.totalSpentLimit
    }
}
const insertTransaction = async ({ event_id, amount, type, invoice, payment_hash, create_at, settled_at, expire_at, status, link_user_id, add_index }) => {
    const sql = `insert into "lnlink_transactions" (event_id,amount,type,invoice,payment_hash,create_at,settled_at,expire_at,status,link_user_id,add_index) values (?,?,?,?,?,?,?,?,?,?,?)`;
    const ret = await db.insert(sql, [event_id, amount, type, invoice, payment_hash, create_at, settled_at, expire_at, status, link_user_id, add_index]);
    return ret?.changes || 0;
}
const updateTransactionByFilter = async ({ add_index, creation_data, expiration_date, state, description_hash, preimage }) => {
    let filter = 'where 1=1';
    let sql = ''
    let args = []
    if (add_index) {
        filter += ` and add_index = ${add_index}`
        sql += `update "lnlink_transactions" set create_at=?,status=?,expire_at=?,description_hash=?,preimage=? ${filter}`;
        args = [creation_data, state, expiration_date, description_hash, preimage]
    }
    const ret = await db.update(sql, args);
    return ret?.changes || 0;
}

const getTransactions = async ({ limit, offset, type }) => {
    let filter = 'where 1=1';
    if (type) {
        filter += ` and "type" = "${type}"`
    }
    const count = await db.get(`select count(*) as total from "lnlink_transactions" ${filter}`);
    const sql = `select id,event_id,amount,type,invoice,payment_hash,create_at,expire_at,settled_at, status,link_user_id,add_index from "lnlink_transactions" ${filter} limit ${limit} offset ${offset}`;
    const list = await db.getAll(sql);
    return {
        total: count.total,
        list: list
    };
}
const getTransactionsByFilter = async ({ link_user_id, type, status, from, until, limit, offset, unpaid }) => {
    let filter = 'where 1=1';
    if (link_user_id) {
        filter += ` and link_user_id = ${link_user_id}`
    }
    if (type) {
        filter += ` and "type" = "${type}"`
    }
    if (status) {
        filter += ` and status = ${status}`
    } else {
        if (!unpaid) {
            if (type === 'incoming') {
                filter += ` and status = ${INVOICE_STATUS.SETTLED}`
            }
            if (type === 'outgoing') {
                filter += ` and status = ${PAYMENT_STATUS.SUCCEEDED}`
            }
        }
    }

    if (from) {
        filter += ` and create_at >= ${from}`
    }
    if (until) {
        filter += ` and create_at <= ${until}`
    }
    if (limit && offset) {
        filter += ` limit ${limit} offset ${offset}`
    }
    const sql = `select id,event_id,amount,"type",invoice,payment_hash,create_at,expire_at,settled_at, status,link_user_id,add_index from "lnlink_transactions" ${filter}`;
    const list = await db.getAll(sql);
    return list;
}
const getMinOpendInvoiveIndex = async () => {
    const ret = await db.get(`select min(add_index) as minIndex from "lnlink_transactions" where status = 0 and type = 'incoming'`);
    return ret.minIndex;
}
const getLnLinkUserListByPage = async ({ page = 1, pageSize = 20, type, onlyRuning }) => {

    let filter = 'where 1=1';
    if (type) {
        filter += ` and account_type = ${type}`
    }
    if (onlyRuning) {
        filter += ` and expire_time > ${dayjs().unix()} and status = 1`
    }
    const count = await db.get(`select count(*) as total from "lnlink_users" ${filter}`);


    //const sql = `select id,name,pubkey,sk,node_pubkey,relay,account_type, social_id, auth_limit, permissions, expire_time,create_time,status from "lnlink_users" `
    const sql = `
            SELECT 
            u.id,
            u.name,
            u.pubkey,
            u.sk,
            u.node_pubkey,
            u.relay,
            u.account_type,
            u.social_id,
            u.auth_limit,
            u.permissions,
            u.expire_time,
            u.create_time,
            u.status,
            COALESCE((SELECT SUM(amount) AS totalOutgoing
                    FROM lnlink_transactions
                    WHERE type = 'outgoing' AND status < 3 AND link_user_id = u.id), 0) -
            COALESCE((SELECT SUM(amount) AS totalIncoming
                    FROM lnlink_transactions
                    WHERE type = 'incoming' AND status < 2 AND link_user_id = u.id), 0) AS budget_spent
        FROM 
            lnlink_users u ${filter} limit ${pageSize} offset ${(page - 1) * pageSize}
    `
    const list = await db.getAll(sql);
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
    statLnLinkUserData,
    getLnlinkUser,
    insertLnlinkUser,
    updateLnlinkUser,
    insertTransaction,
    updateTransactionByFilter,
    getTransactions,
    getTransactionsByFilter,
    getMinOpendInvoiveIndex
}
