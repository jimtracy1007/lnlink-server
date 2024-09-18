const sqlite3 = require("sqlite3").verbose();

const { getDbPath } = require("../../utils/index");
const dbPath = getDbPath();

const initWrapperDb = () => {
  let db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
      return console.error(err.message);
    }
    console.log("Connected to the SQLite database.");
  });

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
    `;

  const sql_create_event_IDX = `
    CREATE INDEX IF NOT EXISTS nostr_events_eventId_IDX ON nostr_events (eventId)
    `;
  /*  const sql_create_table_nwcsks = `
    CREATE TABLE IF NOT EXISTS nwcsks (
        id INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
        pubkey TEXT NOT NULL,
        sk TEXT NOT NULL,
        relay TEXT NOT NULL,
        createTime INTEGER DEFAULT (strftime('%s', 'now'))
     )
    `; */
  const sql_create_table_channel_pendings = `
    CREATE TABLE IF NOT EXISTS fundingchannels (
        id INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
        channel_id TEXT,
        capacity INTEGER,
        local_fund_key TEXT,
        remote_fund_key TEXT,
        fund_addr TEXT,
        txid TEXT,
        tx_index INTEGER,
        channel_point TEXT,
        created_time INTEGER DEFAULT (strftime('%s', 'now')),
        status INTEGER DEFAULT (0)
    )
    `;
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
    `;
  const sql_lnlink_pubkey_IDX = `
    CREATE INDEX IF NOT EXISTS idx_pubkey ON lnlink_users(pubkey);
    `;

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
    `;

  const sql_create_table_lnlink_orders = `
    CREATE TABLE IF NOT EXISTS lnlink_orders (
	      id INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
	      transaction_id INTEGER,
	      user_id INTEGER,
	      create_at INTEGER null default (strftime('%s', 'now'))
  );
    `;
  db.run(sql_create_table_events, function (err) {
    if (err) {
      return console.error(err.message);
    }
    db.run(sql_create_event_IDX, function (err) {
      if (err) {
        return console.error(err.message);
      }
      console.log('Index "nostr_events_eventId_IDX" created successfully.');
    });
    console.log('Table "nostr_events and event_IDX" created successfully.');
  });

  /* db.run(sql_create_table_nwcsks, function (err) {
    if (err) {
      return console.error(err.message);
    }
    console.log('Table "nwcsks" created successfully.');
  }); */
  db.run(sql_create_table_channel_pendings, function (err) {
    if (err) {
      return console.error(err.message);
    }
    console.log('Table "funding_channels" created successfully.');
  });
  db.run(sql_create_table_lnlink_users, function (err) {
    if (err) {
      return console.error(err.message);
    }
    db.run(sql_lnlink_pubkey_IDX, function (err) {
      if (err) {
        return console.error(err.message);
      }
      console.log('Index "idx_pubkey" created successfully.');
    });
    console.log('Table "lnlink_users" created successfully.');
  });
  db.run(sql_create_table_lnlink_transactions, function (err) {
    if (err) {
      return console.error(err.message);
    }
    console.log('Table "lnlink_transactions" created successfully');
  });

  db.run(sql_create_table_lnlink_orders, function (err) {
    if (err) {
      return console.error(err.message);
    }
    console.log('Table "lnlink_orders" created successfully');
  });
  db.close((err) => {
    if (err) {
      console.error(err.message);
    }
    console.log("Close the database connection.");
  });
};
module.exports = initWrapperDb;
