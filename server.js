var express = require('express');
var path = require('path');
var app = express();
var PORT = 3000;

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, function() {
    console.log('Neon Snake server running on http://localhost:' + PORT);
});
