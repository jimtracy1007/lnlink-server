const { sleep } = require("./index.js");

const executeWithRetry = async (fn, args = [], taskName, retryCount = 3, interval = 60000) => {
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
}
module.exports = executeWithRetry;