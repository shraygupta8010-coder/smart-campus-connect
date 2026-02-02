const http = require('http');

const server = http.createServer((req, res) => {
  console.log(`Request: ${req.method} ${req.url}`);
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: 'Hello from raw Node.js', url: req.url }));
});

const PORT = 8081;
server.listen(PORT, () => {
  console.log(`✅ Raw HTTP server listening on port ${PORT}`);
});

server.on('error', (err) => {
  console.error(`❌ Server error: ${err.message}`);
  process.exit(1);
});
