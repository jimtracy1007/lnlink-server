FROM lightninglabs/lightning-terminal:v0.14.0-alpha

RUN apk update && apk add --no-cache nodejs npm
RUN apk --no-cache add tor

RUN adduser -D -u 1000 toruser

WORKDIR /app

COPY ./package.json ./yarn.lock ./

RUN npm install -g yarn

RUN yarn install --frozen-lockfile

VOLUME /root/.lnd
COPY lit.conf /root/.lit/lit.conf

COPY ./ ./

EXPOSE 8443 10009 9735 3000

ENTRYPOINT []
CMD ["./startLit.sh"]