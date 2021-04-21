# Deploy the function
sls deploy

# Put SSM Test Param
aws ssm put-parameter \
  --name "/Test/my-parameter" \
  --value "Secret" \
  --type "String"

  