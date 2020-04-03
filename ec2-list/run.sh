# copy swagger definition to s3 bucket
aws s3 cp swagger.yaml s3://rb-deploy-bucket/ec2_list/swagger.yaml

# package
sam package --template-file template.yaml --output-template-file output.yaml --s3-bucket rb-deploy-bucket

# deploy to CloudFormation
sam deploy --template-file output.yaml --stack-name EC2List --capabilities CAPABILITY_IAM

