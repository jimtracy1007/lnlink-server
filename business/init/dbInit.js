const sqlite3 = require("sqlite3").verbose()
const { getDbPath } = require("../utils/index")

const dbPath = getDbPath()
const Logger = require("../utils/log4js.js")

const logger = new Logger("init")
// 将 SQLite 的 run 方法封装成 Promise 形式
function runQuery(db, query, params = []) {
  return new Promise((resolve, reject) => {
    db.run(query, params, function (err) {
      if (err) {
        reject(err)
      }
      else {
        resolve(this)
      }
    })
  })
}

async function initDb() {
  const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
      console.error(err.message)
      throw new Error("Failed to connect to SQLite database.")
    }
    console.log("Connected to the SQLite database.")
  })

  const sql_create_table_events = `
    CREATE TABLE IF NOT EXISTS nostr_events (
        "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
        "eventId" TEXT,
        "content" TEXT,
        "from" TEXT,
        "to" TEXT,
        "kind" INTEGER, 
        "tags" TEXT, 
        "created_at" INTEGER,
        "replay_eventId" TEXT,
        "replay_err" TEXT,
        "status" INTEGER DEFAULT (0),
        "created_time" integer DEFAULT (strftime('%s', 'now')),
        "replay_time" integer
    )
  `

  const sql_create_event_IDX = `
    CREATE INDEX IF NOT EXISTS nostr_events_eventId_IDX ON nostr_events (eventId)
  `

  const sql_create_table_lnlink_users = `
    CREATE TABLE IF NOT EXISTS lnlink_users (
        id integer not null primary key autoincrement,
        name VARCHAR(80) null,
        pubkey VARCHAR(80) null,
        sk varchar(80) null,
        node_pubkey varchar(80) null,
        relay varchar(255) null,
        account_type INTEGER null,
        social_id varchar(255) null,
        auth_limit INTEGER null,
        status INTEGER null default 1,
        permissions TEXT null,
        asset_id TEXT null, 
        parent_pubkey VARCHAR(80) null,
        create_time INTEGER null default (strftime('%s', 'now')),
        expire_time INTEGER null
    );
  `
  const sql_lnlink_pubkey_IDX = `
    CREATE INDEX IF NOT EXISTS idx_pubkey ON lnlink_users(pubkey);
  `

  const sql_create_table_lnlink_transactions = `
    CREATE TABLE IF NOT EXISTS lnlink_transactions (
        id integer not null primary key autoincrement,
        event_id varchar(255) null,
        amount INTEGER null,
        type varchar(60) null,
        invoice TEXT null,
        add_index INTEGER null,
        payment_hash TEXT null,
        create_at INTEGER null default (strftime('%s', 'now')),
        expire_at INTEGER null,
        status INTEGER null,
        link_user_id INTEGER null, 
        description TEXT null, 
        description_hash TEXT null, 
        preimage TEXT null, 
        fees_paid INTEGER null, 
        settled_at INTEGER null
    );
  `

  const sql_create_table_lnlink_orders = `
    CREATE TABLE IF NOT EXISTS lnlink_orders (
        id INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
        transaction_id INTEGER,
        user_id INTEGER,
        create_at INTEGER null default (strftime('%s', 'now'))
    );
  `

  try {
    await runQuery(db, sql_create_table_events)
    logger.info("Table \"nostr_events\" created successfully.")

    await runQuery(db, sql_create_event_IDX)
    logger.info("Index \"nostr_events_eventId_IDX\" created successfully.")

    await runQuery(db, sql_create_table_lnlink_users)
    console.log("Table \"lnlink_users\" created successfully.")

    await runQuery(db, sql_lnlink_pubkey_IDX)
    console.log("Index \"idx_pubkey\" created successfully.")

    await runQuery(db, sql_create_table_lnlink_transactions)
    logger.info("Table \"lnlink_transactions\" created successfully.")

    await runQuery(db, sql_create_table_lnlink_orders)
    logger.info("Table \"lnlink_orders\" created successfully.")
  }
  catch (err) {
    logger.error(`Error during database setup:${err.message}`)
  }
  finally {
    db.close((err) => {
      if (err) {
        logger.error(`Error during close database setup:${err.message}`)
      }
      else {
        logger.info("Closed the database connection.")
      }
    })
  }
}

module.exports = initDb
