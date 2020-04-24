// All rotues in one
var request = require('request');  
var json2table = require('../json_to_table')

module.exports = function (app, passport) {

	// route middleware to make sure a user is logged in
	function isLoggedIn(req, res, next) {

	    // if user is authenticated in the session, carry on 
	    if (req.isAuthenticated())
	        return next();

	    // if they aren't redirect them to the home page
	    res.redirect('/login');
	}

	// index page 
	app.get('/', isLoggedIn, function(req, res) {   
	    res.render('pages/home', {
	        user : req.user
	    });
	});

	// home page 
	app.get('/home', isLoggedIn, function(req, res) {   
	    res.render('pages/home', {
	        user : req.user
	    });
	});

	// about page 
	app.get('/about', function(req, res) {
	    res.render('pages/about');
	});

    // Angular Client Side Example
    app.get('/angular', function(req, res) {
        res.sendfile('public/angular.html');
    });

    // React Client Side Example
    app.get('/react', function(req, res) {
        res.sendfile('public/react.html');
    });


    // =====================================
    // LOGIN ===============================
    // =====================================
    // show the login form
    app.get('/login', function(req, res) {

        // render the page and pass in any flash data if it exists
        res.render('pages/login.ejs', { message: req.flash('loginMessage') }); 
    });

    // process the login form
    // app.post('/login', do all our passport stuff here);

    // =====================================
    // SIGNUP ==============================
    // =====================================
    // show the signup form
    app.get('/signup', function(req, res) {

        // render the page and pass in any flash data if it exists
        res.render('pages/signup.ejs', { message: req.flash('signupMessage') });
    });

    // process the signup form
    // app.post('/signup', dco all our passport stuff here);

    // =====================================
    // PROFILE SECTION =====================
    // =====================================
    // we will want this protected so you have to be logged in to visit
    // we will use route middleware to verify this (the isLoggedIn function)
    app.get('/profile', isLoggedIn, function(req, res) {
        res.render('pages/profile.ejs', {
            user : req.user // get the user out of session and pass to template
        });
    });

    // =====================================
    // LDAPAITH ROUTES ======================
    // =====================================
    // route for ldap authentication and login

    app.get('/signin', function(req, res) {

        // render the page and pass in any flash data if it exists
        res.render('pages/signin.ejs', { message: req.flash('loginMessage') }); 
    });

    app.post('/signin', passport.authenticate('ldapauth',{ 
                        successRedirect: '/profile',
                        failureRedirect: '/signin',
                        failureFlash: true,
                        session: true }), function(req, res) {
                                 // res.redirect('/'); 
                                 res.json({ name: req.user.ldap.cn, email: req.user.ldap.email });
   });

//    app.post('/signin', function(req, res, next) {
//     passport.authenticate('ldapauth', {successRedirect: '/profile', session: false } , function(err, user, info) {
//         var error = err || info;
//         console.log(user);
//         if (error) return res.json(401, error);
//         if (!user) return res.json(404, {message: 'Something went wrong, please try again.'});   
    
//     })(req, res, next);
//   });

    app.get('/auth/ldap', passport.authenticate('ldapauth', { 
                              successRedirect: '/profile',
                              failureRedirect: '/',
                              failureFlash: true,
                              session: true 
    }));
    

    // handle the callback after ldap has authenticated the user
    app.get('/auth/ldap/callback',
        passport.authenticate('ldapauth', {
            successRedirect : '/profile',
            failureRedirect : '/'
        }));      

    // =====================================
    // FACEBOOK ROUTES =====================
    // =====================================
    // route for facebook authentication and login
    app.get('/auth/facebook', passport.authenticate('facebook', { 
        scope : ['public_profile', 'email']
      }));
  
      // handle the callback after facebook has authenticated the user
      app.get('/auth/facebook/callback',
          passport.authenticate('facebook', {
              successRedirect : '/profile',
              failureRedirect : '/'
          }));

    // facebook routes

    // =====================================
    // TWITTER ROUTES ======================
    // =====================================
    // route for twitter authentication and login
    app.get('/auth/twitter', passport.authenticate('twitter'));

    // handle the callback after twitter has authenticated the user
    app.get('/auth/twitter/callback',
        passport.authenticate('twitter', {
            successRedirect : '/profile',
            failureRedirect : '/'
        }));      


    // =====================================
    // GOOGLE ROUTES =======================
    // =====================================
    // send to google to do the authentication
    // profile gets us their basic information including their name
    // email gets their emails
    app.get('/auth/google', passport.authenticate('google', { scope : ['profile', 'email'] }));

    // the callback after google has authenticated the user
    app.get('/auth/google/callback',
            passport.authenticate('google', {
                    successRedirect : '/profile',
                    failureRedirect : '/'
            }));

    // =====================================
    // GITHUB ROUTES =======================
    // =====================================
    // send to github to do the authentication
    // profile gets us their basic information including their name
    // email gets their emails
    app.get('/auth/github', passport.authenticate('github', { scope : ['profile', 'email'] }));

    // the callback after github has authenticated the user
    app.get('/auth/github/callback',
            passport.authenticate('github', {
                    successRedirect : '/home',
                    failureRedirect : '/'
            }));


 //    // we will call this to start the GitHub Login process
	// app.get('/auth/github', passport.authenticate('github'));

	// // GitHub will call this URL
	// app.get('/auth/github/callback', passport.authenticate('github', { failureRedirect: '/' }),
	//   function(req, res) {
	//     res.redirect('/');
	//   }
	// );

    
    // =====================================
    // LOGOUT ==============================
    // =====================================
    app.get('/logout', isLoggedIn, function(req, res) {
        req.logout();
        res.redirect('/login');
    });

   // process the signup form
   app.post('/signup', passport.authenticate('local-signup', {
    successRedirect : '/profile', // redirect to the secure profile section
    failureRedirect : '/signup', // redirect back to the signup page if there is an error
    failureFlash : true // allow flash messages
   }));

   // process the login form
   app.post('/login', passport.authenticate('local-login', {
    successRedirect : '/home', // redirect to the secure profile section
    failureRedirect : '/login', // redirect back to the signup page if there is an error
    failureFlash : true // allow flash messages
   }));


	// EC2 List page
	app.get('/instances', function(req, res){
	  console.log('Query Instances');
	  //res.redirect('https://4r0xu3bpue.execute-api.ap-southeast-2.amazonaws.com/Staging/instances') 

	   var options = {
	        method: 'GET',
            timeout: 30000,
	        url: 'https://4r0xu3bpue.execute-api.ap-southeast-2.amazonaws.com/Staging/instances',
	    }

          
        // duplicate call to wake up the apigateway
        request(options, function(err, response, body) {
            if (err) {
                return res.status(500).end();
            }
        });  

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
	        
	        if (body) {
                var data = json2table(JSON.parse(body),'table table-hover table-dark table-condensed')
    	        console.log(data)
    	        res.render('pages/ec2_list', {
    	            html :  data 
    	        });
            }             
	    });


	});

}