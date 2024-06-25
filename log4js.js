const log4js = require('log4js');
log4js.configure({
    appenders: {
        lndLog: {
            type: 'dateFile',
            filename: `logs/lnd.log`, // Prefix for the log files
            // pattern: 'yyyy-MM-dd.log', // Date pattern to append to the file name
            alwaysIncludePattern: true,
            keepFileExt: true,
            maxLogSize: 1 * 1024 * 1024, // Maximum file size (5MB)
            numBackups: 0, // Set to 0 to disable old log file backups (overwrite mode)
            compress: false // Set this to true if you want to compress the old log files
        },
        regiterLog: {
            type: 'dateFile',
            filename: `logs/register.log`, // Prefix for the log files
            // pattern: 'yyyy-MM-dd.log', // Date pattern to append to the file name
            alwaysIncludePattern: true,
            keepFileExt: true,
            maxLogSize: 1 * 1024 * 1024, // Maximum file size (5MB)
            numBackups: 0, // Set to 0 to disable old log file backups (overwrite mode)
            compress: false // Set this to true if you want to compress the old log files
        },
        connectPeerLog: {
            type: 'dateFile',
            filename: `logs/connectPeer.log`, // Prefix for the log files
            // pattern: 'yyyy-MM-dd.log', // Date pattern to append to the file name
            alwaysIncludePattern: true,
            keepFileExt: true,
            maxLogSize: 1 * 1024 * 1024, // Maximum file size (5MB)
            numBackups: 0, // Set to 0 to disable old log file backups (overwrite mode)
            compress: false // Set this to true if you want to compress the old log files
        },
        sendAtMessageLog: {
            type: 'dateFile',
            filename: `logs/sendAtMessage.log`, // Prefix for the log files
            // pattern: 'yyyy-MM-dd.log', // Date pattern to append to the file name
            alwaysIncludePattern: true,
            keepFileExt: true,
            maxLogSize: 1 * 1024 * 1024, // Maximum file size (5MB)
            numBackups: 0, // Set to 0 to disable old log file backups (overwrite mode)
            compress: false // Set this to true if you want to compress the old log files
        },
        console: {
            type: 'console'
        }
    },
    categories: {
        default: { appenders: ['lndLog', 'console'], level: 'debug' },
        register: { appenders: ['regiterLog', 'console'], level: 'debug' },
        connectPeer: { appenders: ['connectPeerLog', 'console'], level: 'debug' },
        sendAtMsg: { appenders: ['sendAtMessageLog', 'console'], level: 'debug' },
    }
});
class Logger {
    constructor(category) {
        this.logger = log4js.getLogger(category);
    }

    debug(message) {
        this.logger.debug(message);
    }

    info(message) {
        this.logger.info(message);
    }

    warn(message) {
        this.logger.warn(message);
    }

    error(message) {
        this.logger.error(message);
    }

    fatal(message) {
        this.logger.fatal(message);
    }
}

module.exports = Logger;