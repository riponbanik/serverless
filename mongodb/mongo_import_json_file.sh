# https://gist.github.com/fabien0102/88dcaa184d801fd5e67a
# ls -1 *.json | while read jsonfile; do mongoimport -h <HOST> -d <DB> -c <COLLECTION> -u <username> -p <password> --file $jsonfile --jsonArray --type json; done
ls -1 *.json | while read jsonfile; do mongoimport -d support -c logs --file $jsonfile --jsonArray --type json; done