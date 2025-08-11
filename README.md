# LND-Nostr-Wrapper

This project is an SDK library developed based on the Nostr Asset Protocol, designed to facilitate interactions with Lightning Network Daemon (LND) and RGB nodes, enabling Nostr-based functionalities.

## Local Docker Setup (Regtest Network)

To quickly set up and run the LN-LINK node locally using Docker Compose on the `regtest` network, follow these two simple steps:

1.  **Configure Environment Variables**:
    Edit the environment file `docker/.env.regtest.docker`.
    
    Set the following variables with your desired values:
    *   `LINK_NAME`: A descriptive name for your LN-LINK instance.
    *   `LINK_OWNER`: The Nostr public key or identifier for the owner. This will automatically initialize the Nostr owner upon Docker startup.
    *   `LINK_HTTP_PORT`: The HTTP port where the LN-LINK service will be accessible (e.g., `3000`).
    *   `LINK_NETWORK`: Ensure this is set to `regtest`.
    
    Additionally, ensure the following ports are available and not in use on your system:
    *   `LIT_PORT_LND`
    *   `RGB_LISTENING_PORT`
    *   `RGB_LDK_PEER_LISTENING_PORT`

2.  **Start the LN-LINK Node**:
    Run the following command from the project root directory. This will build the necessary Docker images and start the services in detached mode.
    ```bash
    yarn start:docker:test
    ```

3.  **Access the LN-LINK Node**:
    Once the services are running, open your web browser and navigate to `http://localhost:LINK_HTTP_PORT` (replace `LINK_HTTP_PORT` with the actual port number you configured in the `.env` file). From there, you can view the service status and manage your LN-LINK node via the provided `linkUrl`.

## Key Features
*   SDK Library based on Nostr Asset Protocol.
*   Integration with LND and RGB nodes.
*   Enables Nostr-based functionalities for Lightning and RGB assets.
