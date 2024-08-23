docker-compose --env-file ./docker/litd.env  -f ./docker-compose-litd.yml -p jim up --build
docker-compose --env-file ./docker/litd.env.local.ybin  -f ./docker-compose-litd.yml -p ybin up --build wrapper
docker-compose --env-file ./docker/litd.env.local.wjl  -f ./docker-compose-litd.yml -p wjl up --build wrapper

