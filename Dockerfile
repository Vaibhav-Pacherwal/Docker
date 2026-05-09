FROM node

ENV MONGO_DB_USERNAME=admin \
    MONGO_DB_PASSWORD=password \
    MONGO_URI=mongodb://admin:password@mongo:27017

RUN mkdir -p docker/nodeapp

COPY . /docker/nodeapp

CMD ["node", "docker/nodeapp/server.js"]

