const { convertBuffers } = require("../../utils/index");
const universeService = (client) => {
  const syncUniverse = (request) => {
    return new Promise((resolve, reject) => {
      client.syncUniverse(request, function (err, response) {
        if (err) {
          reject(err);
        }
        resolve(convertBuffers(response));
      });
    });
  };
  const info = (request) => {
    return new Promise((resolve, reject) => {
      client.info(request, function (err, response) {
        if (err) {
          reject(err);
        }
        resolve(convertBuffers(response));
      });
    });
  };
  const addFederationServer = (request) => {
    return new Promise((resolve, reject) => {
      client.addFederationServer(request, function (err, response) {
        if (err) {
          reject(err);
        }
        resolve(convertBuffers(response));
      });
    });
  };

  const listFederationServers = (request) => {
    return new Promise((resolve, reject) => {
      client.listFederationServers(request, function (err, response) {
        if (err) {
          reject(err);
        }
        resolve(convertBuffers(response));
      });
    });
  };

  const queryAssetStats = (request) => {
    return new Promise((resolve, reject) => {
      client.queryAssetStats(request, function (err, response) {
        if (err) {
          reject(err);
        }
        resolve(convertBuffers(response));
      });
    });
  };


  const assetRoots = (request) => {
    return new Promise((resolve, reject) => {
      client.assetRoots(request, function (err, response) {
        if (err) {
          reject(err);
        }
        resolve(convertBuffers(response));
      });
    });
  };

  const assetLeaves = (request) => {
    return new Promise((resolve, reject) => {
      client.assetLeaves(request, function (err, response) {
        if (err) {
          reject(err);
        }
        resolve(response);
      });
    });
  };

  return {
    syncUniverse,
    info,
    addFederationServer,
    listFederationServers,
    queryAssetStats,
    assetLeaves,
    assetRoots
  };
};
module.exports = universeService;
