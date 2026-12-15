// Load the http module
const http = require('http');

// Create the server
const server = http.createServer((req, res) => {
  // Set status code and headers
  res.writeHead(200, {
    'Content-Type': 'text/plain',
    'X-Custom-Header': 'MyHeaderValue'
  });

  // Send response body
  res.end('Hello world');
});

// Listen on port 3000
server.listen(3000, () => {
  console.log('Server running at http://localhost:3000/');
});
