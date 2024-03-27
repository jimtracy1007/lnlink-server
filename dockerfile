FROM node:lts-alpine3.19

WORKDIR /src
# RUN yarn install && yarn start:api:test
EXPOSE 8088
# CMD "yarn install && yarn start:nostr:dev"
CMD ["yarn","start:api:test"]