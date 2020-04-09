var express = require('express');
var app = express();
var request = require('request');  
var path = require('path');
var passport = require('passport');
var json2html = require('json2html')
var json2table = require('./json_to_table')
var GithubStrategy = require('passport-github').Strategy;

passport.use(new GithubStrategy({
    clientID: "d438c36c289b0ed62510",
    clientSecret: "61d0355edd3bdad5a7610bf0b5d5369ba70892ec",
    callbackURL: "http://localhost:30000/auth/github/callback"
  },
  function(accessToken, refreshToken, profile, done) {
    return done(null, profile);
  }
));  

// View Engine
app.set('view engine', 'ejs'); // set up ejs for templating

// main menu route
// app.get('/', function (req, res) {
//   var html = "<ul>\
//     <li><a href='/auth/github'>GitHub</a></li>\
//     <li><a href='/logout'>logout</a></li>\
//     <li><a href='/instances'>Show Instances</a></li>\
//   </ul>";

// 	  // dump the user for debugging
// 	if (req.isAuthenticated()) {
//     console.log(req.user)
// 	  html += "<p>authenticated as user:</p>"
// 	  html += "<pre>" + JSON.stringify(req.user, null, 4) + "</pre>";
// 	}

//   res.send(html);
// });


// index page 
app.get('/', function(req, res) {   
    res.render('pages/index', {
        data: "test"
    });
});

// about page 
app.get('/about', function(req, res) {
    res.render('pages/about');
});

// logout page
app.get('/logout', function(req, res){
  console.log('logging out');
  req.logout();
  res.redirect('/');
});

// EC2 List page
app.get('/instances', function(req, res){
  console.log('Query Instances');
  //res.redirect('https://4r0xu3bpue.execute-api.ap-southeast-2.amazonaws.com/Staging/instances') 

   var options = {
        method: 'GET',
        url: 'https://4r0xu3bpue.execute-api.ap-southeast-2.amazonaws.com/Staging/instances',
    }

    request(options, function(err, response, body) {
        if (err) {
            return res.status(500).end();
        }
        //res.writeHead(200, {'Content-Type': 'text/html'});
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html');
        //res.write(json2html.render(JSON.parse(body)));         
        //res.write(json2table(JSON.parse(body), 'table'));
        //res.end()
        
        var data = json2table(JSON.parse(body),'table table-hover table-dark table-condensed')
        console.log(data)
        res.render('pages/ec2_list', {
            html :  data 
        });         
    });

});

// Express and Passport Session
var session = require('express-session');
app.use(session({secret: "mysessionscret"}));
app.use(passport.initialize());
app.use(passport.session());
app.use(express.static(path.join(__dirname, 'public')));

passport.serializeUser(function(user, done) {
  // placeholder for custom user serialization
  // null is for errors
  done(null, user);
});

passport.deserializeUser(function(user, done) {
  // placeholder for custom user deserialization.
  // maybe you are going to get the user from mongo by id?
  // null is for errors
  done(null, user);
});

// we will call this to start the GitHub Login process
app.get('/auth/github', passport.authenticate('github'));

// GitHub will call this URL
app.get('/auth/github/callback', passport.authenticate('github', { failureRedirect: '/' }),
  function(req, res) {
    res.redirect('/');
  }
);

// Simple middleware to ensure user is authenticated.
// Use this middleware on any resource that needs to be protected.
// If the request is authenticated (typically via a persistent login session),
// the request will proceed.  Otherwise, the user will be redirected to the
// login page.
function ensureAuthenticated(req, res, next) {
  if (req.isAuthenticated()) {
    // req.user is available for use here
    return next(); }

  // denied. redirect to login
  res.redirect('/')
}

app.get('/protected', ensureAuthenticated, function(req, res) {
  res.send("access granted. secure stuff happens here");
});


/**
 * Listen on provided port, on all network interfaces.
 */
 

// var server = app.listen(30000, function () {
//   console.log('Example app listening at http://%s:%s',
//     server.address().address, server.address().port);
// });

/**
Export it to be used from other module 
*/
module.exports = app;