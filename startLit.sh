#!/bin/sh

# 启动Tor服务
tor &
TOR_PID=$!

# 等待Tor的SOCKS端口就绪
echo "等待Tor启动..."
while ! nc -z localhost 9050; do
  sleep 1
done

# 启动litd服务（去掉exec改为后台运行）
litd \
  --httpslisten=0.0.0.0:8443 \
  --insecure-httplisten=0.0.0.0:8442 \
  --uipassword="${LIT_UI_PASSWORD}" \
  --network="${LIT_NETWORK}" \
  --tlsextradomain="${LIT_TLSEXTRADOMAIN}" \
  --tlsextradomain="${LIT_NAME}-litd-${LIT_NETWORK}" \
  --tlsextradomain="${TAPD_TLSEXTRADOMAIN}" \
  --tlsextraip="${LIT_TLSEXTRAIP}" \
  --tlsextraip=127.0.0.1 \
  \
  --lnd-mode=integrated \
  --lnd.bitcoin.active \
  --lnd.bitcoin.${LIT_NETWORK} \
  --lnd.bitcoin.node=bitcoind \
  --lnd.alias="${LND_ALIAS}" \
  --lnd.tlsextradomain="${LIT_TLSEXTRADOMAIN}" \
  --lnd.tlsextradomain="${LIT_NAME}-litd-${LIT_NETWORK}" \
  --lnd.tlsextradomain="${TAPD_TLSEXTRADOMAIN}" \
  --lnd.tlsextradomain=localhost \
  --lnd.tlsextraip="${LIT_TLSEXTRAIP}" \
  --lnd.tlsextraip=127.0.0.1 \
  --lnd.externalip="${LND_EXTERNALIP}" \
  --lnd.rpclisten=0.0.0.0:10009 \
  --lnd.listen=0.0.0.0:9735 \
  --lnd.debuglevel=debug \
  --lnd.rpcmiddleware.enable \
  --lnd.protocol.wumbo-channels \
  --lnd.maxpendingchannels=10 \
  --lnd.protocol.option-scid-alias \
  --lnd.protocol.zero-conf \
  --lnd.protocol.simple-taproot-chans \
  --lnd.protocol.simple-taproot-overlay-chans \
  --lnd.protocol.custom-message=17 \
  --lnd.allow-circular-route \
  --lnd.accept-keysend \
  --lnd.addpeer="${NOSTR_NODE_NPUBKEY}@${NOSTR_NODE_HOST}" \
  \
  --lnd.bitcoind.rpchost="${BITCOIND_RPCHOST}" \
  --lnd.bitcoind.rpcuser="${BITCOIND_RPCUSER}" \
  --lnd.bitcoind.rpcpass="${BITCOIND_RPCPASS}" \
  --lnd.bitcoind.zmqpubrawblock="${BITCOIND_ZMQBLOCK}" \
  --lnd.bitcoind.zmqpubrawtx="${BITCOIND_ZMQRAWTX}" \
  \
  --autopilot.disable \
  \
  --lnd.tor.active \
  --lnd.tor.v3 \
  --lnd.tor.skip-proxy-for-clearnet-targets \
  --lnd.tor.dns=nodes.lightning.directory \
  --lnd.tor.socks=${TOR_SOCKS} \
  --lnd.tor.control=${TOR_CONTROL} \
  \
  --taproot-assets-mode=integrated \
  --taproot-assets.tlsextradomain="${TAPD_TLSEXTRADOMAIN}" \
  --taproot-assets.tlsextraip="${TAPD_TLSEXTRAIP}" \
  --taproot-assets.tlsextraip=127.0.0.1 \
  --taproot-assets.universe.public-access=r \
  --taproot-assets.universe.sync-all-assets \
  --taproot-assets.allow-public-uni-proof-courier \
  --taproot-assets.allow-public-stats \
  --taproot-assets.experimental.rfq.priceoracleaddress=rfqrpc://${ORACLE_SERVER_HOST} \
  \
  --faraday-mode=disable \
  --faraday.min_monitored=24h \
  --faraday.connect_bitcoin \
  --faraday.bitcoin.host="${BITCOIND_RPCHOST}" \
  --faraday.bitcoin.user="${BITCOIND_RPCUSER}" \
  --faraday.bitcoin.password="${BITCOIND_RPCPASS}" \
  --faraday.debuglevel=info \
  \
  --loop-mode=disable \
  --loop.network="${LIT_NETWORK}" \
  --loop.tlsautorefresh \
  --loop.server.host="${LOOP_SERVER}" \
  --loop.server.notls \
  \
  --pool-mode=disable &
LITD_PID=$!


echo "Wating litd start..."
while ! nc -z localhost 8443; do
  sleep 1
done


echo "Runing Link"
node app.js



wait $TOR_PID $LITD_PID
