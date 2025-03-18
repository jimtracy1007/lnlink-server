
#!/bin/bash
# docker compose --env-file./docker/litd-luke.env  -f./docker-compose-link-eliza.yml -p jim up --build
# docker compose --env-file./docker/litd-luke.env  -f./docker-compose-link-eliza.yml -p jim down
docker compose --env-file ./docker/litd-luke.env  -f ./docker-compose-link-lnnode.yml -p jim up --build
