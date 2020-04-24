FROM mongo:latest
RUN mkdir -p /data/logs \
    && mkdir -p /data/document \
    && chown -R mongodb:mongodb /data/logs
VOLUME /data/logs
VOLUME /data/document
CMD ["mongod", "--logpath", "/data/logs/mongo.logs"]