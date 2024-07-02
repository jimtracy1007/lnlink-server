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
module.exports = executeWithRetry;