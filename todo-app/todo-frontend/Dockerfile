FROM node:20 AS deps
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci

FROM deps AS test
WORKDIR /usr/src/app
COPY . .
RUN npm run test:run

FROM test AS build-stage
WORKDIR /usr/src/app
COPY . .
ARG VITE_BACKEND_URL
ENV VITE_BACKEND_URL=$VITE_BACKEND_URL
RUN npm run build

FROM nginx:1.25-alpine
COPY --from=build-stage /usr/src/app/dist /usr/share/nginx/html