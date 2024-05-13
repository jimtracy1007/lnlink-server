const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const path = require('path');
const { getDbPath } = require('./index')
const dbPath = getDbPath();
class DbUtil {
    static dbInstance = null;

    static getDBInstance() {
        if (!DbUtil.dbInstance) {
            DbUtil.dbInstance = new DbUtil();
        }
        return DbUtil.dbInstance;
    }

    async _getDb() {
        if (!this.db) {
            this.db = await open({ filename: dbPath, driver: sqlite3.Database });
        }
        return this.db;
    }

    async get(sql, params) {
        const db = await this._getDb();
        let ret = await db.get(sql, params);
        return ret;
    }

    async getAll(sql, params) {
        const db = await this._getDb();
        let ret = await db.all(sql, params);
        return ret;
    }

    async insert(sql, params) {
        const db = await this._getDb();
        let ret = await db.run(sql, params);
        return ret;
    }

    async update(sql, params) {
        const db = await this._getDb();
        let ret = await db.run(sql, params);
        return ret;
    }

    async close() {
        const db = await this._getDb();
        return await db.close();
    }
}

const db = DbUtil.getDBInstance();
module.exports = {
    db
}