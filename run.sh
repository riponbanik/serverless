# Install SAM - https://aws.amazon.com/serverless/sam/
pip install --user aws-sam-cli


# Create a app
sam init --runtime python3.7 -n basic-aws-apigateway-demo
sam init --runtime nodejs12.x -n ec2-metadata

# package
sam package --template-file template.yaml --output-template-file output.yaml --s3-bucket rb-deploy-bucket

# deploy to CloudFormation
sam deploy --template-file output.yaml --stack-name BasicAWSAPIGatewayDemo --capabilities CAPABILITY_IAM
sam deploy --template-file output.yaml --stack-name BasicCustomAuthorizer --capabilities CAPABILITY_IAM

# copy swagger definition to s3 bucket
aws s3 cp swagger.yaml s3://rb-deploy-bucket/swagger.yaml