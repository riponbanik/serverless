// const axios = require('axios')
// const url = 'http://checkip.amazonaws.com/';
let response;
const REGION = 'ap-southeast-2'; 

/**
 *
 * Event doc: https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html#api-gateway-simple-proxy-for-lambda-input-format
 * @param {Object} event - API Gateway Lambda Proxy Input Format
 *
 * Context doc: https://docs.aws.amazon.com/lambda/latest/dg/nodejs-prog-model-context.html 
 * @param {Object} context
 *
 * Return doc: https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html
 * @returns {Object} object - API Gateway Lambda Proxy Output Format
 * 
 */
exports.handler = function(event, context, callback) {   
    try {
      response = module.exports.get_all_instances();  
      callback(null, response);             
        
    } catch (err) {        
        callback(err);
    }    
};

exports.get_all_instances = function() {   
   // Load the AWS SDK for Node.js
    var AWS = require('aws-sdk');
    
    // Set the region 
    AWS.config.update({region: REGION});

    // Create EC2 service object
    var ec2 = new AWS.EC2({apiVersion: '2016-11-15'});

    var params = {
      DryRun: false
    };

    try {
        // Call EC2 to retrieve policy for selected bucket
        ec2.describeInstances(params, function(err, data) {
            if (err) {
                console.log("Error", err.stack);
                return err;
                //callback(err);
            } else {
                console.log("Success", JSON.stringify(data));
                const instances = data.Reservations.map(item => {
                var tags = item.Instances[0].Tags;              
                var name = '';
                for (var k = 0; k < tags.length; k++) {
                          if (tags[k].Key == 'Name') {
                               name = tags[k].Value                               
                             }

                    }          

                 return {
                   Name: name, 
                   id: item.Instances[0].InstanceId,
                   type: item.Instances[0].InstanceType,
                   ami: item.Instances[0].ImageId,
                   zone: item.Instances[0].Placement['AvailabilityZone'],                  
                   vpc:  item.Instances[0].VpcId,                                
                   subnet: item.Instances[0].SubnetId,
                   EbsOptimized: item.Instances[0].EbsOptimized,                   
                   EnaSupport: item.Instances[0].EnaSupport,
                   ip: item.Instances[0].PrivateIpAddress,
                   dnsName:item.Instances[0].PrivateDnsName,
                   status: item.Instances[0].State['Name']                       
                  };
                });
                console.log("Instances", JSON.stringify(instances));
                
                // const ret = await axios(url);
                response = {
                    'statusCode': 200,
                     'headers': {
                        "Access-Control-Allow-Origin": "*"
                    },
                    'body': JSON.stringify(instances)
                }
                //callback(null, response);
            }
        });    
        
    } catch (err) {
        console.log(err);
        return err;
    }

    return response
}

