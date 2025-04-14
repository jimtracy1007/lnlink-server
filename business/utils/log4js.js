const { getConfig } = require("@business/common/getConfig.js")

const config = getConfig()
const log4js = require("log4js")

const logLevel = config.LIT_NETWORK === "mainnet" ? "info" : "debug"
const { getConfigFilePath } = require("./path")

const { logsPath } = getConfigFilePath()
log4js.configure({
  appenders: {
    lnd: {
      type: "dateFile",
      filename: `${logsPath}/lnd.log`, // Prefix for the log files
      pattern: "yyyy-MM-dd.log", // Date pattern to append to the file name
      alwaysIncludePattern: true,
      keepFileExt: true,
      maxLogSize: 1 * 1024 * 1024, // Maximum file size (5MB)
      numBackups: 5, // Set to 0 to disable old log file backups (overwrite mode)
      compress: true, // Set this to true if you want to compress the old log files
    },
    tapd: {
      type: "dateFile",
      filename: `${logsPath}/tapd.log`, // Prefix for the log files
      pattern: "yyyy-MM-dd.log", // Date pattern to append to the file name
      alwaysIncludePattern: true,
      keepFileExt: true,
      maxLogSize: 1 * 1024 * 1024, // Maximum file size (5MB)
      numBackups: 5, // Set to 0 to disable old log file backups (overwrite mode)
      compress: true, // Set this to true if you want to compress the old log files
    },
    nostr: {
      type: "dateFile",
      filename: `${logsPath}/nostr.log`, // Prefix for the log files
      pattern: "yyyy-MM-dd.log", // Date pattern to append to the file name
      alwaysIncludePattern: true,
      keepFileExt: true,
      maxLogSize: 1 * 1024 * 1024, // Maximum file size (5MB)
      numBackups: 5, // Set to 0 to disable old log file backups (overwrite mode)
      compress: true, // Set this to true if you want to compress the old log files
    },
    nwc: {
      type: "dateFile",
      filename: `${logsPath}/nwc.log`, // Prefix for the log files
      pattern: "yyyy-MM-dd.log", // Date pattern to append to the file name
      alwaysIncludePattern: true,
      keepFileExt: true,
      maxLogSize: 1 * 1024 * 1024, // Maximum file size (5MB)
      numBackups: 5, // Set to 0 to disable old log file backups (overwrite mode)
      compress: true, // Set this to true if you want to compress the old log files
    },
    job: {
      type: "dateFile",
      filename: `${logsPath}/job.log`, // Prefix for the log files
      pattern: "yyyy-MM-dd.log", // Date pattern to append to the file name
      alwaysIncludePattern: true,
      keepFileExt: true,
      maxLogSize: 1 * 1024 * 1024, // Maximum file size (5MB)
      numBackups: 5, // Set to 0 to disable old log file backups (overwrite mode)
      compress: true, // Set this to true if you want to compress the old log files
    },
    init: {
      type: "dateFile",
      filename: `${logsPath}/init.log`, // Prefix for the log files
      pattern: "yyyy-MM-dd.log", // Date pattern to append to the file name
      alwaysIncludePattern: true,
      keepFileExt: true,
      maxLogSize: 1 * 1024 * 1024, // Maximum file size (5MB)
      numBackups: 5, // Set to 0 to disable old log file backups (overwrite mode)
      compress: true, // Set this to true if you want to compress the old log files
    },
    console: {
      type: "console",
    },
  },
  categories: {
    default: { appenders: ["lnd", "console"], level: logLevel },
    lnd: { appenders: ["lnd", "console"], level: logLevel },
    tapd: { appenders: ["tapd", "console"], level: logLevel },
    job: { appenders: ["job", "console"], level: logLevel },
    init: { appenders: ["init", "console"], level: logLevel },
    nostr: { appenders: ["nostr", "console"], level: logLevel },
    nwc: { appenders: ["nwc", "console"], level: logLevel },
  },
})
class Logger {
  constructor(category) {
    this.logger = log4js.getLogger(category)
  }

  debug(message) {
    this.logger.debug(message)
  }

  info(message) {
    this.logger.info(message)
  }

  warn(message) {
    this.logger.warn(message)
  }

  error(message) {
    this.logger.error(message)
  }

  fatal(message) {
    this.logger.fatal(message)
  }
}

module.exports = Logger
