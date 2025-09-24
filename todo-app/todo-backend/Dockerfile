FROM node:20
WORKDIR /usr/src/app
COPY --chown=node:node . .
RUN npm ci --omit=dev
EXPOSE 4000
USER node
CMD npm start