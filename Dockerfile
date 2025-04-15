FROM lightninglabs/lightning-terminal:v0.14.0-alpha

RUN apk update && apk add --no-cache nodejs npm
RUN apk --no-cache add tor
RUN apk add --no-cache curl
RUN adduser -D -u 1000 toruser
COPY torrc /etc/tor/torrc

WORKDIR /app

COPY ./package.json ./yarn.lock ./

RUN npm install -g yarn

RUN yarn install --frozen-lockfile

VOLUME /root/.link
VOLUME /root/.lit
VOLUME /root/.lnd
VOLUME /root/.tapd
VOLUME /root/.loop
VOLUME /root/.tor
VOLUME /root/.logs

COPY ./ ./

EXPOSE 8443 10009 9735 8090

ENTRYPOINT []
CMD ["node","./app.js"] 