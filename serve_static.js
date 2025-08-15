var express = require('express');
var app = express();

app.use(express.static('public'));

app.get('/', function(req, res) {
    res.send('Static Files Server - Place files in public folder to serve them');
});

var server = app.listen(5000, function () {
    var host = server.address().address
    var port = server.address().port
    
    console.log("Static Files Server listening at http://%s:%s", host, port)
})