const mempoolJS = require('../lib/mempool.min.js');

function fetchAdapter(config) {
    return new Promise((resolve, reject) => {
        const { url, method = 'get', data, headers } = config;
        const options = {
            method,
            headers: { ...headers },
        };

        if (data !== undefined) {
            // Serialize data if necessary (e.g., for POST requests)
            options.body = JSON.stringify(data);
            options.headers['Content-Type'] = 'application/json';
        }

        fetch(url, options)
            .then(response => {
                // Handle successful responses
                if (!response.ok) {
                    // Axios expects thrown errors for non-2xx status codes
                    const error = new Error('Request failed with status ' + response.status);
                    error.response = response;
                    throw error;
                }

                return response.json(); // Assuming JSON response; adjust as needed
            })
            .then(data => {
                resolve({ data });
            })
            .catch(reject);
    });
}

const { bitcoin } = mempoolJS({
    protocol: 'https', // optional, defaults to http for localhost, otherwise https
    hostname: 'mempool.space',
    network: process.env.NETWORK_ENV || 'testnet',
    config: {
        adapter: (config) => {
            return fetchAdapter({
                url: `${config.baseURL}${config.url}`,
                headers: {
                    'Content-Type': 'application/json',
                },
            })
        }
    }
})
// const test = async () => {
//     const channel = await bitcoin.lightning.getChannel({ id: '2841372242155208705' });
//     console.log("🚀 ~ channel:", channel)
// }
// test();
module.exports = bitcoin