const { db } = require('../../utils/sqliteDb.js');

const insertCommand = async (eventId, command, from, to) => {
    const ret = await db.insert('insert into "nostrevents" (eventId, command,from_addr,to_addr) values (?,?,?,?)', [eventId, command, from, to]);
    return ret?.changes || 0;
}
const updateCommand = async (eventId, { replayMsg, replayEventId, status, replayErr }) => {
    let updateSql = '';
    let args = []
    if (replayMsg) {
        updateSql = 'update "nostrevents" set replay_msg = ?,replay_eventId=?,status=?,replay_time=? where eventId = ?';
        args = [replayMsg, replayEventId, status, Date.now(), eventId]
    } else if (replayErr) {
        updateSql = 'update "nostrevents" set replay_err = ?,status=?,replay_time=? where eventId = ?';
        args = [replayErr, status, Date.now(), eventId]
    } else {
        updateSql = 'update "nostrevents" set status=? where eventId = ?';
        args = [status, eventId]
    }
    const ret = await db.update(updateSql, args);
    return ret?.changes || 0;
}
const getUnReplayEvents = async () => {
    const ret = await db.getAll('select * from "nostrevents" where status = 1 or status = 4');
    return ret
}

module.exports = {
    insertCommand,
    updateCommand,
    getUnReplayEvents
}
