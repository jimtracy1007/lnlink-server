const timersMap = new Map()
async function executeWithRetry(fn, args = [], funcName, delay = 60 * 1000, logger) {
  const retry = async () => {
    try {
      await fn(...args)
      // logger.info(`Attempt ${funcName} succeeded`)
    }
    catch (e) {
      logger.error(`Attempt ${funcName} failed with: ${e.message}, retrying in ${delay / 1000} seconds`)
    }
    finally {
      setTimeout(retry, delay) // Schedule next call after delay
    }
  }
  retry()
}
async function terminateableRetryExecute(fn, args, taskName, maxRetries = 0, delay = 60 * 1000, logger) {
  if (timersMap.has(taskName)) {
    clearTimeout(timersMap.get(taskName))
    timersMap.delete(taskName)
  }
  const retry = async (attempt = 1) => {
    try {
      Array.isArray(args) ? await fn(...args) : await fn(args)
      logger.info(`✅ Attempt ${taskName} succeeded`)
    }
    catch (e) {
      logger.warn(`Attempt ${taskName} failed with: ${e.message}, retrying in ${delay / 1000} seconds`)
      if (maxRetries && attempt >= maxRetries) {
        logger.error(`Attempt ${taskName} failed after ${attempt} attempts`)
        return false
      }
      const timer = setTimeout(() => retry(attempt + 1), delay)
      timersMap.set(taskName, timer)
    }
  }
  retry()
}

async function retryUntilSuccess(fn, args, taskName, maxRetries = 10, delay = 1000, logger) {
  return new Promise((resolve, reject) => {
    const retry = async (attempt = 1) => {
      try {
        const ret = await fn(...args)
        if (ret !== undefined) {
          logger.info(`✅ Attempt ${taskName} succeeded`)
          resolve(ret)
          return
        }
        throw new Error(`${taskName} returned falsy value`)
      }
      catch (error) {
        logger.warn(`Attempt ${attempt}/${maxRetries} for ${taskName} failed: ${error.message}`)

        if (attempt >= maxRetries) {
          logger.error(`❌ ${taskName} failed after ${maxRetries} attempts`)
          reject(error)
          return
        }

        setTimeout(() => {
          retry(attempt + 1).catch(reject)
        }, delay)
      }
    }
    retry(1).catch(reject)
  })
}

module.exports = {
  executeWithRetry,
  terminateableRetryExecute,
  retryUntilSuccess,
}
