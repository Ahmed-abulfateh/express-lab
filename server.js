const express = require('express'); 
const app = express(); 
const port = 3000;

// serve static files from public folder
app.use(express.static('public'));


app.get('/homepage', (req, res) => {
  res.sendFile(__dirname + '/views/homepage.html');
});

app.get('/about', (req, res) => {
  res.sendFile(__dirname + '/views/about.html');
});

app.get('/test', (req, res) => {
  res.sendFile(__dirname + '/views/test.html');
});

// start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
