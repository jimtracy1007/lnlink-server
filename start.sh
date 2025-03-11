docker-compose --env-file ./docker/litd.env.local.jim  -f ./docker-compose-litd.yml -p jim up --build
docker-compose --env-file ./docker/litd.env.local.ybin  -f ./docker-compose-litd.yml -p ybin up --build link
docker-compose --env-file ./docker/litd.env.local.wjl  -f ./docker-compose-litd.yml -p wjl up --build link
docker-compose --env-file ./docker/litd.env.local.hj  -f ./docker-compose-litd.yml -p hj up --build link

docker-compose --env-file ./docker/litd-luke.env  -f ./docker-compose-lnnode.yml -p jim up --build

docker-compose --env-file ./docker/litd-luke.env  -f ./docker-compose-lnnode.yml -p azel up --build
#初始化页面 http://127.0.0.1:8090/initOwner.html