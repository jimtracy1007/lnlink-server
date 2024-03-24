const { db } = require('../../utils/sqliteDb.js');

const insertCommand = async (eventId, command, publickey) => {
    const ret = await db.insert('insert into "nostrevents" (eventId, command,publickey) values (?,?,?)', [eventId, command, publickey]);
    return ret;
}
const updateCommand = async (eventId, { replayMsg, status }) => {
    let updateSql = '';
    let args = []
    if (replayMsg) {
        //const base64ReplayMsg = Buffer.from(replayMsg, 'base64').toString('base64')
        updateSql = 'update "nostrevents" set replay_msg = ?,status=? where eventId = ?';
        args = [replayMsg, status, eventId]
    } else {
        updateSql = 'update "nostrevents" set status=? where eventId = ?';
        args = [status, eventId]
    }
    const ret = await db.update(updateSql, args);
    return ret;
}
module.exports = {
    insertCommand,
    updateCommand
}
