# LND-LINK

It is an SDK library developed based on the NOSTR ASSET protocol.

## Local Docker Setup

To start the project locally using Docker Compose, follow these steps:

1.  Copy the environment variable sample file:
    ```bash
    cp ./docker/.env.sample ./docker/.env.<network>
    ```
    Replace `<network>` with your desired network (e.g., `regtest`, `testnet`).

2.  Configure the newly created `.env.<network>` file. Ensure the following ports are not in use on your system:
    *   `LIT_PORT_LND`
    *   `RGB_LISTENING_PORT`
    *   `LINK_HTTP_PORT`
    *   `RGB_LDK_PEER_LISTENING_PORT`
    You can also configure the `LINK_OWNER` variable to automatically initialize the Nostr owner upon Docker startup.

3.  Run the following command to build and start the Docker containers:
    ```bash
    docker compose --env-file ./docker/.env.<network> -f ./docker-compose-lnnode.yml up --build
    ```
    Remember to replace `<network>` with the name you used in step 1.

4.  Once the services are running, open your web browser and navigate to `localhost:LINK_HTTP_PORT` (replace `LINK_HTTP_PORT` with the port number you configured in the `.env` file) to view the service status and manage your node via the `linkUrl`.
