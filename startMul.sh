#!/bin/bash

# check if the number of arguments is correct
if [ "$#" -ne 2 ]; then
    echo "Usage: $0 <start_number> <count>"
    exit 1
fi

# read start_number and count from input
start_number=$1
count=$2

# calculate end_number
end_number=$((start_number + count - 1))

# loop through the range of start_number to end_number
for (( i=start_number; i<=end_number; i++ ))
do
    echo "Setting up and starting containers with index: $i"

    # 创建.env文件
    env_file="./docker/$i.env"
    echo "Creating environment file: $env_file"

    # 填充.env文件内容
    cat > $env_file << EOF
BITCOIND_RPCHOST=188.166.204.141
BITCOIND_RPCUSER=tahub-dev-testnet
BITCOIND_RPCPASS=akPOpwZ7F2
BITCOIND_ZMQPUBRAWBLOCK=tcp://188.166.204.141:28332
BITCOIND_ZMQPUBRAWTX=tcp://188.166.204.141:28333

SERVICENAME=na$i
NETWORK=testnet
PORT=$i
GRPC_PORT=$((i + 10000))

GRPC_HOST=
CERT_FILE_PATH=
MACAROON_FILE_PATH=
NOSTR_RELAY_URI=
EOF

    # 使用docker-compose启动容器
    docker-compose --env-file $env_file -f ./docker-compose.yml up --build -d
done

echo "Containers setup and startup complete."