#!/bin/bash

function stop() {
    start_number=$1
    count=$2
    # calculate end_number
    end_number=$((start_number + count - 1))

    # loop through the range of start_number to end_number
    for (( i=start_number; i<=end_number; i++ ))
    do
        echo "Stop containers with index: $i"
        # stop containers
        docker stop na$i-lnd
        docker stop na$i-wrapper
        docker stop na$i-tor-service
    done
}

function restart() {
    start_number=$1
    count=$2
    # calculate end_number
    end_number=$((start_number + count - 1))

    # loop through the range of start_number to end_number
    for (( i=start_number; i<=end_number; i++ ))
    do
        echo "Stop containers with index: $i"
        # stop containers
        docker restart na$i-lnd
        docker restart na$i-wrapper
        docker restart na$i-tor-service
    done
}

function update() {
    start_number=$1
    count=$2
    git pull
    build $start_number $count
}

function build() {
    echo "Building containers"
    start_number=$1
    count=$2
    # calculate end_number
    end_number=$((start_number + count - 1))
# loop through the range of start_number to end_number
for (( i=start_number; i<=end_number; i++ ))
do
    echo "Setting up and starting containers with index: $i"

    # create environment file
    env_file="./docker/$i.env"
    echo "Creating environment file: $env_file"

    # write environment variables to the environment file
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

    # start containers
    docker-compose --env-file $env_file -f ./docker-compose.yml up --build -d
done
}

# check if the number of arguments is correct
if [ "$#" -ne 3 ]; then
    echo "Usage: $0 <action> <start_number> <count>"
    exit 1
fi

# read start_number and count from input
action=$1
start_number=$2
count=$3
echo "Action: $action"
echo "Start number: $start_number"
echo "Count: $count"
if [ "$action" == "restart" ]; then
    restart $start_number $count
elif [ "$action" == "stop" ]; then
    stop $start_number $count
elif [ "$action" == "build" ]; then
    build $start_number $count
elif [ "$action" == "update" ]; then
    update $start_number $count
else
    echo "Invalid action: $action"
    exit 1
fi