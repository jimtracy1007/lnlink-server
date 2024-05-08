const { db } = require('../../utils/sqliteDb.js');
const { EVENT_HANDLE_STATUS } = require('../../constants/index.js')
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
    const ret = await db.getAll('select id,pubkey,sk,relay,createTime from "nwcsks"');
    return ret
}

module.exports = {
    insertEvent,
    updateEvent,
    getUnReplayEvents,
    insertNWC,
    getNWCList
}
