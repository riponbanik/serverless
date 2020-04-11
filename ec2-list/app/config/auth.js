// config/auth.js

var ldapAuth = {          
      url: 'ldap://localhost:389',
      bindDN: 'cn=admin,dc=docker,dc=lab,dc=local',
      bindCredentials: 'Passw0rd',
      searchBase: 'ou=Users,dc=docker,dc=lab,dc=local',
      searchFilter: '(cn={{username}})'    
  };

// expose our config directly to our application using module.exports
module.exports = {

    'facebookAuth' : {
        'clientID'      : '226625257889436', // your App ID
        'clientSecret'  : '4ee06e41f42c28cc9fe265f9dc1d0beb', // your App Secret
        'callbackURL'   : 'http://localhost:3000/auth/facebook/callback',
        'profileURL'    : 'https://graph.facebook.com/v2.5/me?fields=first_name,last_name,email',
        'profileFields' : ['id', 'email', 'name'] // For requesting permissions from Facebook API
    },

    'twitterAuth' : {
        'consumerKey'       : 'lILVdzeEY9RVIUwi12MECIiLQ',
        'consumerSecret'    : 'FcaSII8Zfgd93kJHbCjNeRwx3vui8lPdi70PHV87HCagEDepae',
        'callbackURL'       : 'http://localhost:3000/auth/twitter/callback'
    },

    'googleAuth' : {
        'clientID'      : '478491562685-fvugk0k5qtotaek8uqj5gmmea5imq6h4.apps.googleusercontent.com',
        'clientSecret'  : 'X7IcjU4oFHtnINoXluYZR8D3',
        'callbackURL'   : 'http://localhost:3000/auth/google/callback'
    },

    'githubAuth' : {
        'clientID'      : 'd438c36c289b0ed62510',
        'clientSecret'  : '61d0355edd3bdad5a7610bf0b5d5369ba70892ec',
        'callbackURL'   : 'http://localhost:3000/auth/github/callback'
    },

    'ldapAuth' : ldapAuth

};