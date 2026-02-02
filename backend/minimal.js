const http = require('http');

try {
  const server = http.createServer((req, res) => {
    console.log(`Got request: ${req.method} ${req.url}`);
    res.writeHead(200);
    res.end('OK');
  });

  server.on('error', (err) => {
    console.error('Server error event:', err);
  });

  server.on('listening', () => {
    console.log('Server is now LISTENING');
    const addr = server.address();
    console.log(`Actual listening on: ${JSON.stringify(addr)}`);
  });

  server.listen(5000, '127.0.0.1', () => {
    console.log('Listening on 127.0.0.1:5000');
  });

  // Keep the process alive
  setInterval(() => {
    console.log('.');
  }, 5000);
} catch (err) {
  console.error('Error in startup:', err);
  process.exit(1);
}

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
});
