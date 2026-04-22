# syntax=docker/dockerfile:1

ARG NODE_VERSION=24

FROM node:${NODE_VERSION}-alpine AS build

WORKDIR /usr/src/app

COPY . .

RUN npm ci && npm run build

FROM nginx:1.29.2 

COPY --from=build /usr/src/app/dist/ /usr/share/nginx/html
COPY --from=build /usr/src/app/docker/configs/nginx/default.conf /etc/nginx/conf.d/default.conf

EXPOSE 8080