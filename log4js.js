const log4js = require('log4js');

class Logger {
    constructor(category) {
        // Configure log4js with the settings that suit your needs
        log4js.configure({
            appenders: {
                dateFileAppender: {
                    type: 'dateFile',
                    filename: `logs/${category}.log`, // Prefix for the log files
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
                default: { appenders: ['dateFileAppender', 'console'], level: 'debug' }
            }
        });

        // Create a logger instance for the specified category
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