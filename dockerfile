FROM node:lts-alpine3.19

WORKDIR /src
COPY . .
RUN yarn install
EXPOSE 8088
# CMD "yarn install && yarn start:nostr:dev"
CMD ["yarn","start:api:test"]