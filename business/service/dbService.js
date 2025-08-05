const {
  EVENT_HANDLE_STATUS,
  INVOICE_STATUS,
  PAYMENT_STATUS,
  ACCOUNT_TYPE,
} = require("@constants/index.js")
const dayjs = require("dayjs")
const { db } = require("../utils/dbUtils.js")

function buildUpdateQuery(tableName, updateFields, whereFields) {
  const setClauses = []
  const whereClauses = []
  const values = []

  for (const key in updateFields) {
    if (Object.prototype.hasOwnProperty.call(updateFields, key)) {
      if (updateFields[key] !== undefined) {
        setClauses.push(`${key} = ?`)
        values.push(updateFields[key])
      }
    }
  }

  for (const key in whereFields) {
    if (Object.prototype.hasOwnProperty.call(whereFields, key)) {
      whereClauses.push(`${key} = ?`)
      values.push(whereFields[key])
    }
  }

  const sql = `UPDATE ${tableName} SET ${setClauses.join(
    ", ",
  )} WHERE ${whereClauses.join(" AND ")}`

  return { sql, values }
}
async function insertEvent(event) {
  const {
    kind,
    created_at,
    tags,
    content,
    pubkey,
    id,
  } = event
  const to = tags?.find(item => item[0] === "p")?.[1]
  const ret = await db.insert(
    "insert into \"nostr_events\" (eventId,content,kind,created_at,tags,`from`,`to`) values (?,?,?,?,?,?,?)",
    [id, content, kind, created_at, JSON.stringify(tags), pubkey, to],
  )
  return ret?.changes || 0
}
async function updateEvent(id, {
  replayEventId,
  status,
  replayErr,
}) {
  let updateSql = ""
  let args = []
  if (replayEventId) {
    updateSql
      = "update \"nostr_events\" set replay_eventId=?,status=?,replay_time=? where id = ?"
    args = [replayEventId, status, Date.now(), id]
  }
  else if (replayErr) {
    updateSql
      = "update \"nostr_events\" set replay_err = ?,status=?,replay_time=? where id = ?"
    args = [replayErr, status, Date.now(), id]
  }
  else {
    updateSql = "update \"nostr_events\" set status=? where id = ?"
    args = [status, id]
  }
  const ret = await db.update(updateSql, args)
  return ret?.changes || 0
}
async function getUnReplayEvents(limit = 5) {
  const ret = await db.getAll(
    `select * from "nostr_events" where status = ${EVENT_HANDLE_STATUS.NO_HANDLE} limit ${limit}`,
  )
  return ret
}
async function insertNWC({
  pubkey,
  sk,
  relay,
}) {
  const ret = await db.insert(
    "insert into \"nwcsks\" (pubkey, sk,relay) values (?,?,?)",
    [pubkey, sk, relay],
  )
  return ret?.changes || 0
}
async function getNWCList() {
  const ret = await db.getAll(
    `select id,name,pubkey,sk,node_pubkey,relay,account_type, social_id, auth_limit, permissions, expire_time,create_time,status from "lnlink_users"`,
  )
  return ret
}

async function getLnlinkUser({
  social_id,
  pubkey,
  id,
  name,
  asset_id,
  include_expired = false,
}) {
  const now = dayjs().unix()
  if (!id) {
    if (!social_id && !pubkey) {
      throw new Error("social_id or pubkey is required.")
    }
  }

  let filter = "1=1"
  if (social_id) {
    filter += ` and social_id = '${social_id}'`
  }
  if (pubkey) {
    filter += ` and pubkey = '${pubkey}'`
  }
  if (asset_id) {
    filter += ` and asset_id = '${asset_id}'`
  }
  if (name) {
    filter += ` and name = '${name}'`
  }
  if (id) {
    filter += ` and id = ${id}`
  }
  if (!include_expired) {
    filter += ` and expire_time > ${now} `
  }

  const sql = `select id,name,pubkey,sk,node_pubkey,relay,account_type, social_id, auth_limit, permissions, expire_time,create_time,status,asset_id,parent_pubkey from "lnlink_users" where ${filter}`
  const ret = await db.get(sql)
  return ret
}

async function getLNDOwner() {
  const sql = `select id,name,pubkey,sk,node_pubkey,relay,account_type, social_id, auth_limit, permissions, expire_time,create_time,status,asset_id,parent_pubkey from "lnlink_users" where account_type=${ACCOUNT_TYPE.OWNER}`
  const ret = await db.get(sql)
  return ret
}
async function getFlashRegister() {
  const sql = `select id,name,pubkey,sk,node_pubkey,relay,account_type, social_id, auth_limit, permissions, expire_time,create_time,status,asset_id,parent_pubkey from "lnlink_users" where account_type=${ACCOUNT_TYPE.FLASH_REGISTER}`
  const ret = await db.get(sql)
  return ret
}

async function getTotalAuthLimitByParent({ parent_pubkey, asset_id }) {
  const sql = `select sum(auth_limit) as total from "lnlink_users" where parent_pubkey = ? and asset_id = ?`
  const params = [parent_pubkey, asset_id]
  const ret = await db.get(sql, params)
  return ret?.total || 0
}

async function insertLnlinkUser({
  name,
  pubkey,
  sk,
  node_pubkey,
  relay,
  asset_id,
  account_type,
  social_id,
  auth_limit,
  permissions,
  expire_time,
  parent_pubkey = null,
}) {
  const isExist = await getLnlinkUser({
    pubkey,
    include_expired: true,
  })
  if (!isExist) {
    const ret = await db.insert(
      "insert into \"lnlink_users\" (name,pubkey, sk,node_pubkey,relay,account_type,social_id,auth_limit,permissions,expire_time,asset_id,parent_pubkey) values (?,?,?,?,?,?,?,?,?,?,?,?)",
      [
        name,
        pubkey,
        sk,
        node_pubkey,
        relay,
        account_type,
        social_id,
        auth_limit,
        permissions,
        expire_time,
        asset_id,
        parent_pubkey,
      ],
    )
    return ret?.changes || 0
  }
  return 0
}
async function statLnLinkUserData() {
  const totalAuthBudget = await db.getAll(
    `select asset_id, sum(auth_limit) as total from "lnlink_users" group by asset_id`,
  )
  const sql = `
    SELECT 
    COALESCE(SUM(CASE WHEN t.type = 'outgoing' AND t.status < 3 THEN t.amount ELSE 0 END), 0) -
    COALESCE(SUM(CASE WHEN t.type = 'incoming' AND t.status = 1 THEN t.amount ELSE 0 END), 0) AS totalSpentLimit
    FROM 
        lnlink_transactions t
    WHERE 
        t.type IN ('incoming', 'outgoing');
    `
  const budgetSpendRet = await db.get(sql)
  return {
    total_auth_budget: totalAuthBudget,
    budget_spent: budgetSpendRet?.totalSpentLimit,
  }
}
async function insertTransaction({
  event_id,
  amount,
  type,
  invoice,
  payment_hash,
  create_at,
  settled_at,
  expire_at,
  status,
  link_user_id,
  add_index,
}) {
  const sql = `insert into "lnlink_transactions" (event_id,amount,type,invoice,payment_hash,create_at,settled_at,expire_at,status,link_user_id,add_index) values (?,?,?,?,?,?,?,?,?,?,?)`
  const ret = await db.insert(sql, [
    event_id,
    amount,
    type,
    invoice,
    payment_hash,
    create_at,
    settled_at,
    expire_at,
    status,
    link_user_id,
    add_index,
  ])
  return ret?.changes || 0
}
async function updateTransactionByFilter({
  add_index,
  type,
  create_at,
  expire_at,
  status,
  description_hash,
  preimage,
  payment_hash,
  settled_at,
  amount,
  fees_paid,
}) {
  if (type === "incoming") {
    const { sql, values } = buildUpdateQuery(
      "lnlink_transactions",
      {
        create_at,
        status,
        expire_at,
        description_hash,
        settled_at,
        preimage,
      },
      { add_index, type },
    )
    const ret = await db.update(sql, values)
    return ret?.changes || 0
  }
  if (type === "outgoing") {
    const { sql, values } = buildUpdateQuery(
      "lnlink_transactions",
      {
        create_at,
        status,
        expire_at,
        description_hash,
        preimage,
        add_index,
        settled_at,
        amount,
        fees_paid,
      },
      { payment_hash, type },
    )
    const ret = await db.update(sql, values)
    return ret?.changes || 0
  }
}

async function getTransactions({
  limit,
  offset,
  type,
}) {
  let filter = "where 1=1"
  if (type) {
    filter += ` and "type" = "${type}"`
  }
  const count = await db.get(
    `select count(*) as total from "lnlink_transactions" ${filter}`,
  )
  const sql = `select id,event_id,amount,type,invoice,payment_hash,create_at,expire_at,settled_at, status,link_user_id,add_index from "lnlink_transactions" ${filter} limit ${limit} offset ${offset}`
  const list = await db.getAll(sql)
  return {
    total: count.total,
    list,
  }
}
async function getTransactionByInvoice({ invoice }) {
  const sql = `select id,event_id,amount,type,invoice,payment_hash,create_at,expire_at,settled_at, status,link_user_id,add_index from "lnlink_transactions" where invoice=?`
  const transaction = await db.get(sql, [invoice])
  return transaction
}
// only use for payInvoiceAndCreateFlashAccount
async function getTransactionUser({ invoice }) {
  const sql = `select lt.id,event_id,lt.amount,lt.type,invoice,payment_hash,lt.create_at,lt.expire_at,lt.settled_at,
  lt.status,link_user_id,add_index,lu.account_type ,lu.social_id from lnlink_transactions lt
  join lnlink_users lu on lt.link_user_id = lu.id where lt.invoice=?`
  const transaction = await db.get(sql, [invoice])
  return transaction
}
async function getTransactionsByFilter({
  link_user_id,
  type,
  status,
  from,
  until,
  limit,
  offset = 0,
  unpaid,
  addIndex,
  paymentHash,
  invoice,
  asset_id,
}) {
  let filter = "where 1=1"
  if (link_user_id) {
    filter += ` and link_user_id = ${link_user_id}`
  }
  if (type) {
    filter += ` and "type" = "${type}"`
  }
  if (status === undefined) {
    if (unpaid) {
      if (type === "incoming") {
        filter += ` and lt.status <= ${INVOICE_STATUS.ACCEPTED}`
      }
      if (type === "outgoing") {
        filter += ` and lt.status <= ${PAYMENT_STATUS.INITIATED}`
      }
    }
    else {
      if (type === "incoming") {
        filter += ` and lt.status = ${INVOICE_STATUS.SETTLED}`
      }
      if (type === "outgoing") {
        filter += ` and lt.status = ${PAYMENT_STATUS.SUCCEEDED}`
      }
    }
  }
  else {
    if (type === "incoming") {
      filter += ` and lt.status = ${status}`
    }
    else {
      filter += ` and lt.status = ${status}`
    }
  }

  if (from) {
    filter += ` and lt.create_at >= ${from}`
  }
  if (until) {
    filter += ` and lt.create_at <= ${until}`
  }
  if (addIndex) {
    filter += ` and add_index = ${addIndex}`
  }
  if (paymentHash) {
    filter += ` and payment_hash = '${paymentHash}'`
  }
  if (invoice) {
    filter += ` and invoice = '${invoice}'`
  }
  if (asset_id) {
    filter += ` and lu.asset_id = '${asset_id}'`
  }
  filter += " ORDER BY lt.create_at DESC "

  if (limit) {
    filter += ` limit ${limit} offset ${offset}`
  }
  const sql = `select lt.id,event_id,amount,"type",invoice,payment_hash,lt.create_at,lt.expire_at,lt.settled_at, lt.status,link_user_id,add_index,lu.pubkey,lu.asset_id from "lnlink_transactions" lt left join "lnlink_users" lu on lt.link_user_id = lu.id ${filter} `
  const list = await db.getAll(sql)

  const sqlStat = `select count(*) as total,link_user_id,"type",lt.status,lt.create_at from "lnlink_transactions" lt left join "lnlink_users" lu on lt.link_user_id = lu.id ${filter}`

  const count = await db.get(sqlStat)
  return { list, total: count.total }
}
async function getMinOpendInvoiveIndex() {
  const ret = await db.get(
    `select min(add_index) as minIndex from "lnlink_transactions" where status = 0 and type = 'incoming'`,
  )
  return ret.minIndex
}
async function getLnLinkUserListByPage({
  page = 1,
  pageSize = 20,
  type,
  onlyRuning,
  parent_pubkey,
  search,
}) {
  let filter = "where 1=1 and account_type!=3 and account_type!=4"
  const params = []

  if (type) {
    filter += ` and account_type = ?`
    params.push(type)
  }
  if (onlyRuning) {
    filter += ` and expire_time > ? and status = 1`
    params.push(dayjs().unix())
  }
  if (parent_pubkey) {
    filter += ` and parent_pubkey = ?`
    params.push(parent_pubkey)
  }
  if (search) {
    filter += ` and (name like ? or social_id like ? or pubkey like ?)`
    const searchQuery = `%${search}%`
    params.push(searchQuery, searchQuery, searchQuery)
  }

  filter += " order by create_time desc"
  const countSql = `select count(*) as total from "lnlink_users" ${filter}`
  const count = await db.get(countSql, params)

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
      u.asset_id,
      (SELECT IFNULL(SUM(amount), 0) AS totalOutgoing
        FROM lnlink_transactions
        WHERE type = 'outgoing' AND status < 3 AND link_user_id = u.id) -
      (SELECT IFNULL(SUM(amount), 0) AS totalIncoming
        FROM lnlink_transactions
        WHERE type = 'incoming' AND status = 1 AND link_user_id = u.id) AS budget_spent
    FROM 
      lnlink_users u
    ${filter}
    LIMIT ? OFFSET ?
  `

  params.push(pageSize, (page - 1) * pageSize)
  const users = await db.getAll(sql, params)

  return { count: count.total, list: users }
}

async function getAvailableUserSumAuthLimit(assetId, parentPubkey) {
  let sql = `select sum(auth_limit) as total from "lnlink_users" where asset_id = ?`
  const params = [assetId]
  if (parentPubkey) {
    sql += ` and parent_pubkey = ?`
    params.push(parentPubkey)
  }
  const ret = await db.get(sql, params)
  return ret?.total || 0
}

async function updateLnlinkUser({ id, status }) {
  const ret = await db.update(
    "update \"lnlink_users\" set status=? where id = ?",
    [status, id],
  )
  return ret?.changes || 0
}

async function getPendingChannel(channelId) {
  let sql = `select id,channel_id,capacity,local_fund_key,remote_fund_key,fund_addr,txid,tx_index,created_time,status from "fundingchannels"`
  if (!channelId) {
    sql += " where status = 0 or status = 1"
  }
  else {
    sql += ` where channel_id = '${channelId}'`
  }
  const ret = await db.get(sql)
  return ret
}

async function insertFundingChannel({
  channel_id,
  capacity,
  local_fund_key,
  remote_fund_key,
  fund_addr,
}) {
  const ret = await db.insert(
    `insert into "fundingchannels" (channel_id,capacity,local_fund_key,remote_fund_key,fund_addr) values (?,?,?,?,?)`,
    [channel_id, capacity, local_fund_key, remote_fund_key, fund_addr],
  )
  return ret?.changes || 0
}

async function updateFundingChannel({
  channel_id,
  status,
  txid,
  txIndex,
  channelPoint,
}) {
  let updateSql = ""
  updateSql = "update \"fundingchannels\" set "
  let args = []
  if (txid) {
    updateSql += "txid=?,tx_index=?,"
    args = args.concat([txid, txIndex])
  }
  if (channelPoint) {
    updateSql += "channel_point=?,"
    args = args.concat([channelPoint])
  }
  if (status) {
    updateSql += "status=?"
    args = args.concat([status])
  }
  updateSql += " where channel_id = ?"
  args = args.concat([channel_id])
  const ret = await db.update(updateSql, args)
  return ret?.changes || 0
}

async function insertLnLinkOrder({ transaction_id, user_id }) {
  const sql = `insert into "lnlink_orders" (transaction_id,user_id) values (?,?)`
  const ret = await db.insert(sql, [transaction_id, user_id])
  return ret?.changes || 0
}

async function getLnlinkUserByInvoiceAndOrder({ invoice }) {
  const sql = `select lu.id,lu.name,lu.pubkey,lu.sk,lu.node_pubkey,lu.relay,lu.account_type,lu.social_id,lu.auth_limit,lu.permissions,lu.expire_time,lu.create_time,lu.status,lu.asset_id,lt.invoice,lt.amount,lt.type,lt.status as lt_status,lt.settled_at
from lnlink_users lu join lnlink_orders lo on lu.id = lo.user_id join lnlink_transactions lt on lo.transaction_id = lt.id where lt.invoice = ?`
  const ret = await db.get(sql, [invoice])
  return ret
}
async function getTransactionsByNetwork(args) {
  const {
    network,
    type,
    page_index,
    page_size,
  } = args
  if (network === "lightning") {
    const { list, total } = await getTransactionsByFilter({
      limit: page_size,
      offset: (page_index - 1) * page_size,
      type,
    })
    return {
      list,
      total,
    }
  }
  return {
    list: [],
    total: 0,
  }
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
  getLNDOwner,
  getFlashRegister,
  insertLnlinkUser,
  updateLnlinkUser,
  insertTransaction,
  updateTransactionByFilter,
  getTransactions,
  getTransactionsByNetwork,
  getTransactionsByFilter,
  getTransactionByInvoice,
  getMinOpendInvoiveIndex,
  getAvailableUserSumAuthLimit,
  getTotalAuthLimitByParent,
  insertLnLinkOrder,
  getTransactionUser,
  getLnlinkUserByInvoiceAndOrder,
}
