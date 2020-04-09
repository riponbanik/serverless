var http = require('http'); var json2html = require('json2html')
http.createServer(function (req, res) {
    var myJson = {
        a_table: [
            {name: 'hugo', tel: '1234561234', email: 'hugo@blah.com'},
            {name: 'joe', tel: '1234569999', email: 'joe@blah.com'}
        ],
        straigh_array: ['a','b','c'],
        an_object: {
            myAttribute: {a:1, b:2},
            anotherAttribute: {r:1, d:2}
            }
    };
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.end(json2html.render(myJson));
}).listen(1337, '127.0.0.1');