var express = require('express');
var app = express();
var path = require('path');
var passport = require('passport');
var json2html = require('json2html')
var morgan       = require('morgan');
var flash    = require('connect-flash');
var cookieParser = require('cookie-parser');
var bodyParser   = require('body-parser');
var session      = require('express-session');

//var configDB = require('./config/database.js');

// configuration ===============================================================
//mongoose.connect(configDB.url); // connect to our database
require('./config/passport')(passport); // pass passport for configuration

// set up our express application
app.use(morgan('dev')); // log every request to the console
app.use(cookieParser()); // read cookies (needed for auth)
app.use(bodyParser()); // get information from html forms

// View Engine
app.set('view engine', 'ejs'); // set up ejs for templating

// Passport Session
var session = require('express-session');
app.use(session({secret: "mysessionscret"}));
app.use(passport.initialize());
app.use(passport.session());
app.use(flash()); // use connect-flash for flash messages stored in session
app.use(express.static(path.join(__dirname, 'public')));

// Routes
require('./routes/all.js')(app,passport);

module.exports = app;