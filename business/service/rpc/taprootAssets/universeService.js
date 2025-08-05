const { convertBuffers } = require("../../../utils/index")

function universeService(client) {
  const syncUniverse = (request) => {
    return new Promise((resolve, reject) => {
      client.syncUniverse(request, (err, response) => {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      })
    })
  }
  const info = (request) => {
    return new Promise((resolve, reject) => {
      client.info(request, (err, response) => {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      })
    })
  }
  const addFederationServer = (request) => {
    return new Promise((resolve, reject) => {
      client.addFederationServer(request, (err, response) => {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      })
    })
  }

  const listFederationServers = (request) => {
    return new Promise((resolve, reject) => {
      client.listFederationServers(request, (err, response) => {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      })
    })
  }

  const queryAssetStats = (request) => {
    return new Promise((resolve, reject) => {
      client.queryAssetStats(request, (err, response) => {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      })
    })
  }
  const queryAssetRoots = (request) => {
    return new Promise((resolve, reject) => {
      client.queryAssetRoots(request, (err, response) => {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      })
    })
  }

  const assetRoots = (request) => {
    return new Promise((resolve, reject) => {
      client.assetRoots(request, (err, response) => {
        if (err) {
          reject(err)
        }
        resolve(convertBuffers(response))
      })
    })
  }

  const assetLeaves = (request) => {
    return new Promise((resolve, reject) => {
      client.assetLeaves(request, (err, response) => {
        if (err) {
          reject(err)
        }
        resolve(response)
      })
    })
  }

  return {
    syncUniverse,
    info,
    addFederationServer,
    listFederationServers,
    queryAssetStats,
    assetLeaves,
    assetRoots,
    queryAssetRoots,
  }
}
module.exports = universeService
