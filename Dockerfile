# 基于 lightninglabs/lightning-terminal:v0.14.0-alpha 镜像
FROM lightninglabs/lightning-terminal:v0.14.0-alpha

# 更新 apk 索引并安装 Node.js 和 npm
RUN apk update && apk add --no-cache nodejs npm
RUN apk --no-cache add tor

RUN adduser -D -u 1000 toruser

# 设置工作目录
WORKDIR /app

# 将 Node.js 应用所需的依赖文件复制进容器
COPY ./package.json ./yarn.lock ./

RUN npm install -g yarn
# 安装依赖，确保锁定版本
RUN yarn install --frozen-lockfile

VOLUME /root/.lnd
# COPY lit.conf /root/.lit/lit.conf
# 将应用代码复制到工作目录
COPY ./ ./

# 暴露 lightning-terminal 和 Node.js 应用可能需要的端口（根据实际情况调整）
EXPOSE 8443 10009 9735 3000

# 容器启动时，同时启动 lightning-terminal 的守护进程（litd）和 Node 应用
ENTRYPOINT []
CMD ["./startLit.sh"]