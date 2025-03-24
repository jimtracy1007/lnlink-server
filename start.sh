
#!/bin/bash
# docker compose --env-file./docker/litd-luke.env  -f./docker-compose-link-eliza.yml -p jim up --build
# docker compose --env-file./docker/litd-luke.env  -f./docker-compose-link-eliza.yml -p jim down

# docker compose --env-file ./docker/litd-luke.env  -f ./docker-compose-lnnode.yml -p jim up --build
# docker network create lnfi_network
docker compose --env-file ./docker/litd.env.local.jim  -f ./docker-compose-lnnode.yml -p wjl up --build
