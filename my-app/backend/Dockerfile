FROM node:20 AS deps
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm install --legacy-peer-deps 

FROM deps AS build
WORKDIR /usr/src/app
COPY . .
RUN npm run tsc

FROM node:20 AS runtime
WORKDIR /usr/src/app
ENV NODE_ENV=production
ENV PORT=4000

COPY package*.json ./
RUN npm install --legacy-peer-deps --omit=dev

COPY --from=build /usr/src/app/build ./build

USER node
EXPOSE 4000
CMD ["node", "build/index.js"]