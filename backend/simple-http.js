const http = require('http');

const server = http.createServer((req, res) => {
  console.log(`[REQ] ${req.method} ${req.url}`);
  res.writeHead(200);
  res.end('OK');
});

const PORT = 8080;
server.listen(PORT, '127.0.0.1', () => {
  const addr = server.address();
  console.log(`✅ HTTP Server listening on ${addr.address}:${addr.port}`);
});

server.on('error', (err) => {
  console.error(`❌ Error: ${err.code}`);
  process.exit(1);
});
