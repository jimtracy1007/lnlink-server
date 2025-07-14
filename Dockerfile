FROM lnfi/rgb-lightning-node:0.1.8 as rgbbuilder

FROM lightninglabs/lightning-terminal:v0.14.0-alpha

RUN apk update && apk add --no-cache nodejs npm
RUN apk --no-cache add tor
RUN apk add --no-cache curl
RUN apk add ca-certificates openssl
RUN apk add --no-cache python3 make g++
RUN adduser -D -u 1000 toruser
#COPY torrc /etc/tor/torrc

WORKDIR /app

COPY ./package.json ./yarn.lock ./

RUN npm install -g yarn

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

COPY --from=rgbbuilder /usr/bin/rgb-lightning-node /usr/bin/rgb-lightning-node

EXPOSE 8443 10009 9735 8090 3001 9736

ENTRYPOINT []
CMD ["node","./start.js"] 