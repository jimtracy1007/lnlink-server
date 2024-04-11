FROM node:lts-alpine3.19

WORKDIR /src
COPY . .
RUN yarn install
EXPOSE 8089

CMD ["yarn","start:api:test"]