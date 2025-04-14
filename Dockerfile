FROM lightninglabs/lightning-terminal:v0.14.0-alpha

RUN apk update && apk add --no-cache nodejs npm
RUN apk --no-cache add tor

RUN adduser -D -u 1000 toruser
COPY torrc /etc/tor/torrc

WORKDIR /app

COPY ./package.json ./yarn.lock ./

RUN npm install -g yarn

RUN yarn install --frozen-lockfile

VOLUME /root/.lnd

COPY ./ ./

EXPOSE 8443 10009 9735 3000 8090

ENTRYPOINT []
CMD ["node","./app.js"] 