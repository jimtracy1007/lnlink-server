//const { sleep } = require("./index.js");

/* const executeWithRetry = async (fn, args = [], taskName, retryCount = 3, interval = 60000) => {
    while (true) {
        let success = false;
        for (let i = 0; i < retryCount; i++) {
            try {
                await fn(...args);
                success = true;
                break;
            } catch (error) {
                console.error(`Attempt ${taskName} ${i + 1} failed with error: ${error.message}`);
            }
        }
        if (!success) {
            console.log(`All ${retryCount} attempts failed. Waiting for ${interval / 1000} seconds before retrying...`);
        }
        await sleep(interval)
    }
} */

const executeWithRetry = async (fn, args = [], taskName, maxRetries = 0, delay = 60 * 1000, logger) => {
    //let attempts = 0;
    setInterval(async () => {
        try {
            await fn(...args);
        } catch (e) {
            logger.error(`Attempt ${taskName} failed with error: ${e.message}`);
        }

    }, delay)

    // async function attempt() {
    //     try {
    //         const result = await fn(...args);
    //         logger.info(`Operation ${taskName} succeeded`);
    //         return result;
    //     } catch (error) {
    //         if (attempts < maxRetries) {
    //             attempts++;
    //             logger.error(`Attempt ${taskName} failed, retrying in ${delay}ms...`);
    //         } else {
    //             logger.error(`All attempts ${taskName} failed`);
    //         }
    //     } finally {
    //         setTimeout(attempt, delay);
    //     }
    // }

    // await attempt();
}
module.exports = executeWithRetry;