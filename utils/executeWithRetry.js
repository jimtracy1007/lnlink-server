const timersMap = new Map();
const executeWithRetry = async (fn, args = [], taskName, maxRetries = 0, delay = 60 * 1000, logger) => {
    const retry = async () => {
        try {
            await fn(...args);
            logger.info(`✅ Attempt ${taskName} succeeded`);
        } catch (e) {
            logger.warn(`Attempt ${taskName} failed with: ${e.message}, retrying in ${delay / 1000} seconds`);
        } finally {
            setTimeout(retry, delay);  // Schedule next call after delay
        }
    };
    retry();
};
const terminateableRetryExecute = async (fn, args, taskName, maxRetries = 0, delay = 60 * 1000, logger) => {
    if (timersMap.has(taskName)) {
        clearTimeout(timersMap.get(taskName));
        timersMap.delete(taskName);
    }
    console.log('timersMap-------->:', args);
    const retry = async (attempt = 1) => {
        try {
            Array.isArray(args) ? await fn(...args) : await fn(args);
            logger.info(`✅ Attempt ${taskName} succeeded`);
        } catch (e) {
            logger.warn(`Attempt ${taskName} failed with: ${e.message}, retrying in ${delay / 1000} seconds`);
            if (maxRetries && attempt >= maxRetries) {
                logger.error(`Attempt ${taskName} failed after ${attempt} attempts`);
                return false;
            }
            const timer = setTimeout(() => retry(attempt + 1), delay);
            timersMap.set(taskName, timer);
        }
    };
    retry();
}
module.exports = {
    executeWithRetry,
    terminateableRetryExecute
};