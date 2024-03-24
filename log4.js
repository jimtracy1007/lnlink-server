const log4js = require('log4js')
const createLogger = (loggerName) => {
    log4js.configure({
        replaceConsole: false,
        appenders: {
            console: {
                type: 'console',
            },
            out: { type: 'stdout', layout: { type: 'coloured' } },
            [loggerName]: {
                type: 'dateFile',
                filename: `./logs/${loggerName}.log`,
                pattern: 'run-yyyy-MM-dd',
                alwaysIncludePattern: true,
                maxLogSize: "10M",
            }
        },
        categories: {
            default: { appenders: ['console'], level: 'info' }, // Add default category
            [loggerName]: { appenders: [loggerName, 'out'], level: 'info' },
        }
    });

    return log4js.getLogger(loggerName);
}
module.exports = createLogger;
