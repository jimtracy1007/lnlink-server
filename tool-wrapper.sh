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
        #docker stop na$i-lnd
        docker stop na$i-wrapper
        #docker stop na$i-tor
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
        #docker restart na$i-lnd
        docker restart na$i-wrapper
        #docker restart na$i-tor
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
    network=$3
    # Calculate end_number
    end_number=$((start_number + count - 1))

    # Loop through the range of start_number to end_number
    for (( i=start_number; i<=end_number; i++ ))
    do
        echo "Setting up and starting containers with index: $i"

        # Create environment file from a template
        env_file="./docker/$i.env"
        template_file="./docker/env-$network.sample"
        echo "Creating environment file: $env_file from template: $template_file"

        # Copy the template file to a new environment file
        cp $template_file $env_file

        # Replace placeholders in the environment file
        sed -i '' "s/{SERVICENAME}/na$i/g" $env_file
        sed -i '' "s/{PORT}/$i/g" $env_file
        sed -i '' "s/{NETWORK}/$network/g" $env_file
        sed -i '' "s/{GRPC_PORT}/$((10009))/g" $env_file

        # Start containers
        docker-compose --env-file $env_file -f ./docker-compose-wrapper.yml up --build -d
    done
}


# check if the number of arguments is correct
if [ "$#" -ne 4 ]; then
    echo "Usage: $0 <action> <start_number> <count>"
    exit 1
fi

# read start_number and count from input
action=$1
start_number=$2
count=$3
network=$4
echo "Action: $action"
echo "Start number: $start_number"
echo "Count: $count"
if [ "$action" == "restart" ]; then
    restart $start_number $count $network
elif [ "$action" == "stop" ]; then
    stop $start_number $count $network
elif [ "$action" == "build" ]; then
    build $start_number $count $network
elif [ "$action" == "update" ]; then
    update $start_number $count $network
else
    echo "Invalid action: $action"
    exit 1
fi