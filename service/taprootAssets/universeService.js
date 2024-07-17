const { convertBuffers } = require('../../utils/index')
const universeService = (client) => {
    const syncUniverse = (request) => {
        return new Promise((resolve, reject) => {
            client.syncUniverse(request, function (err, response) {
                if (err) {
                    reject(err)

                }
                resolve(convertBuffers(response))
            });
        })
    }
    const info = (request) => {
        return new Promise((resolve, reject) => {
            client.info(request, function (err, response) {
                if (err) {
                    reject(err)

                }
                resolve(convertBuffers(response))
            });
        })
    }
    return {
        syncUniverse,
        info
    }
}
module.exports = universeService