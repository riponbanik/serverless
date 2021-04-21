# Deploy the function
sls deploy

# Put SSM Test Param
aws dynamodb create-table \
  --table-name TestTable \
  --attribute-definitions '[
    {
        "AttributeName": "key",
        "AttributeType": "S"
    }
  ]' \
  --key-schema '[
    {
        "AttributeName": "key",
        "KeyType": "HASH"
    }
  ]' \
  --provisioned-throughput '{
    "ReadCapacityUnits": 1,
    "WriteCapacityUnits": 1
  }'
  