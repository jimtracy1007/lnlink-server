docker buildx build --platform linux/amd64 -t lnfi/lnnode:amd64 --push .
docker buildx build --platform linux/arm64 -t lnfi/lnnode:arm64 --push .

docker manifest create --amend lnfi/lnnode:0.1.1 lnfi/lnnode:amd64 lnfi/lnnode:arm64
docker manifest push lnfi/lnnode:0.1.1