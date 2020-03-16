## https://medium.com/@awskarthik82/part-1-securing-aws-api-gateway-using-aws-cognito-oauth2-scopes-410e7fb4a4c0

# Get Access Token
curl -X POST --user <app client id>:<app client secret> 'https://api-product-rb.auth.ap-southeast-2.amazoncognito.com/oauth2/token?grant_type=client_credentials' -H 'Content-Type: application/x-www-form-urlencoded'

curl -X POST --user 59umade989l0nmlhkst5leoqd5:1hmmjo3jfh5a4h2hg4o1e8pc5r29v4hv5gh9sv33f0ske7gkansk 'https://api-product-rb.auth.ap-southeast-2.amazoncognito.com/oauth2/token?grant_type=client_credentials' -H 'Content-Type: application/x-www-form-urlencoded'

# Passing Scope
curl -X POST --user <app client id>:<app client secret> 'https://api-product-rb.auth.ap-southeast-2.amazoncognito.com/oauth2/token?grant_type=client_credentials&scope=product-api/delete_product' -H 'Content-Type: application/x-www-form-urlencoded'
curl -X POST --user 59umade989l0nmlhkst5leoqd5:1hmmjo3jfh5a4h2hg4o1e8pc5r29v4hv5gh9sv33f0ske7gkansk 'https://api-product-rb.auth.ap-southeast-2.amazoncognito.com/oauth2/token?grant_type=client_credentials&scope=product-api/delete_product' -H 'Content-Type: application/x-www-form-urlencoded'

# Test create DynamoDB table entry
curl -X POST 'https://<Invoke URL>?TableName=products' -H 'Content-Type: application/json' -d '{"TableName": "products","Item": {"product": {"S": "android"},"id": {"S": "1"}}}'

curl -X POST 'https://vaiqfx88h4.execute-api.ap-southeast-2.amazonaws.com/dev/OAuthAPITest?TableName=products' -H 'Content-Type: application/json' -d '{"TableName": "products","Item": {"product": {"S": "android"},"id": {"S": "1"}}}'

curl -X POST 'https://vaiqfx88h4.execute-api.ap-southeast-2.amazonaws.com/dev/OAuthAPITest?TableName=products' -H 'Content-Type: application/json' -d '{"TableName": "products","Item": {"product": {"S": "apple"},"id": {"S": "2"}}}'

# Test Get from DynamoDB
curl -X GET 'https://<Invoke URL>?TableName=products' -H 'Content-Type: application/json'
curl -X GET 'https://vaiqfx88h4.execute-api.ap-southeast-2.amazonaws.com/dev/OAuthAPITest?TableName=products' -H 'Content-Type: application/json'

# Test Delete
curl -X DELETE 'https://<Invoke URL>?TableName=products' -H 'Content-Type: application/json' -d '{"TableName": "products","Key": {"id":{"S": "1"}}}'
curl -X DELETE 'https://vaiqfx88h4.execute-api.ap-southeast-2.amazonaws.com/dev/OAuthAPITest?TableName=products' -H 'Content-Type: application/json' -d '{"TableName": "products","Key": {"id":{"S": "1"}}}'

# Test with Access Token
curl -X GET 'https://vaiqfx88h4.execute-api.ap-southeast-2.amazonaws.com/dev/OAuthAPITest?TableName=products' -H 'Content-Type: application/json' -H 'Authorization:<access_token>'

# Login in Cognito
https://YOUR_SUB_DOMAIN.auth.us-east-1.amazoncognito.com/login?response_type=code&client_id=YOUR_APP_CLIENT_ID&redirect_uri=YOUR_CALLBACK_URL

# Self Registraion in Cognito
https://YOUR_SUB_DOMAIN.auth.us-east-1.amazoncognito.com/signup?response_type=code&client_id=YOUR_APP_CLIENT_ID&redirect_uri=YOUR_CALLBACK_URL