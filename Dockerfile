
FROM lightninglabs/lightning-terminal:v0.14.0-alpha as terminal_builder

FROM lnfi/rgb-lightning-node:0.1.9 as rgb_builder

FROM node:22-bookworm

RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    tor \
    python3 \
    make \
    g++ \
    musl \
    && rm -rf /var/lib/apt/lists/*

COPY --from=terminal_builder /bin/litd /usr/local/bin/


COPY --from=rgb_builder /usr/bin/rgb-lightning-node /usr/bin/


RUN adduser --system --group --no-create-home toruser

WORKDIR /app

COPY ./package.json ./yarn.lock ./


RUN yarn install --frozen-lockfile --ignore-optional

VOLUME /root/.link
VOLUME /root/.lit
VOLUME /root/.lnd
VOLUME /root/.tapd
VOLUME /root/.loop
VOLUME /root/.tor
VOLUME /root/.logs
VOLUME /root/.rgb

COPY ./ ./

RUN chmod +x /usr/bin/rgb-lightning-node /usr/local/bin/*

EXPOSE 8443 10009 9735 8090 3001 9736

ENTRYPOINT []
CMD ["node","./start.js"] 