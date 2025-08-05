FROM lightninglabs/lightning-terminal:v0.14.0-alpha as terminal_builder
FROM lnfi/rgb-lightning-node:0.2.0 as rgb_builder


FROM node:22-bookworm


RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    tor \
    python3 \
    make \
    g++ \
    musl \
    && rm -rf /var/lib/apt/lists/* \
    && adduser --system --group --no-create-home toruser


COPY --from=terminal_builder /bin/litd /usr/local/bin/
COPY --from=terminal_builder /bin/lncli /usr/local/bin/
COPY --from=terminal_builder /bin/tapcli /usr/local/bin/
COPY --from=rgb_builder /usr/bin/rgb-lightning-node /usr/bin/
RUN chmod +x /usr/bin/rgb-lightning-node /usr/local/bin/*


WORKDIR /app


COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile --ignore-optional


COPY . .


VOLUME ["/root/.link", "/root/.lit", "/root/.lnd", "/root/.tapd", "/root/.loop", "/root/.tor", "/root/.logs", "/root/.rgb"]


EXPOSE 8443 10009 9735 8090 3001 9736


CMD ["node", "./start.js"] 