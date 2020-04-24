docker run --name mongodb -p 27017:27017  -v data:/data/db -d mongo
docker run --name mongodb -p 27017:27017  -v /mnt/workspace/data/node-login:/data/db -d mongo
docker run --name mongodb -p 27017:27017  -v c:/workspace/private/docker/mongodb/data:/data/db -d mongo

# Create volume on host and run
docker volume create --name=mongodata
docker run --name mongodb -p 27017:27017 -v mongodata:/data/db -d mongo

# Build image and run
docker build -t mymongo .
docker run -d --name mongodb -p 27017:27017 -v mongodata:/data/db -v c:\workspace\private\docker\mongodb\logs:/data/logs mymongo

# Run using docker compose
docker-compose up -d

# Run mongo shell
mongo

# Create database and collections
use go;
db.someData.insert({x:0, y:1})
db.someData.insert({x:1, y:2})
db.someData.insert({x:2, y:3})
db.someData.count()

# Find records of a collection
db.someData.find()

# List databases
show databases;

# Get collection name
db.getCollectionNames()

# Delete all records of a collection
db.someData.remove()

# Delete entrire collection
db.someData.drop()

# List collections
show collections
