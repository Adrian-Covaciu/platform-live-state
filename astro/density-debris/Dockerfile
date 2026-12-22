FROM --platform=$BUILDPLATFORM node:24-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY astro.config.mjs tsconfig.json ./
COPY public/ ./public/
COPY src/ ./src/
RUN npm run build

FROM nginx/nginx-unprivileged:stable-alpine

COPY --from=build /app/dist/ /usr/share/nginx/html/

EXPOSE 8080
