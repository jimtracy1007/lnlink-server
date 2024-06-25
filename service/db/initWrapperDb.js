const sqlite3 = require('sqlite3').verbose();

const { getDbPath } = require('../../utils/index')
const dbPath = getDbPath();

const initWrapperDb = () => {
    let db = new sqlite3.Database(dbPath, (err) => {
        if (err) {
            return console.error(err.message);
        }
        console.log('Connected to the SQLite database.');
    });

    const sql_create_table_events = `
    CREATE TABLE IF NOT EXISTS nostrevents (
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
        "created_time" integer DEFAULT CURRENT_TIMESTAMP,
        "replay_time" integer
    )
    `;

    const sql_create_event_IDX = `
    CREATE INDEX IF NOT EXISTS nostrevents_eventId_IDX ON nostrevents (eventId)
    `
    const sql_create_table_nwcsks = `
    CREATE TABLE IF NOT EXISTS nwcsks (
        id INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
        pubkey TEXT NOT NULL,
        sk TEXT NOT NULL,
        relay TEXT NOT NULL,
        createTime INTEGER DEFAULT (CURRENT_TIMESTAMP)
     )
    `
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
        created_time INTEGER DEFAULT (CURRENT_TIMESTAMP),
        status INTEGER DEFAULT (0)
    )
    `
    db.run(sql_create_table_events, function (err) {
        if (err) {
            return console.error(err.message);
        }
        db.run(sql_create_event_IDX, function (err) {
            if (err) {
                return console.error(err.message);
            }
            console.log('Index "nostrevents_eventId_IDX" created successfully.');
        });
        console.log('Table "nostrevents and nwcsks" created successfully.');
    });

    db.run(sql_create_table_nwcsks, function (err) {
        if (err) {
            return console.error(err.message);
        }
    })
    db.run(sql_create_table_channel_pendings, function (err) {
        if (err) {
            return console.error(err.message);
        }
    })
    db.close((err) => {
        if (err) {
            console.error(err.message);
        }
        console.log('Close the database connection.');
    });
}
module.exports = initWrapperDb