const express = require('express');
require('dotenv').config();

console.log('[START] Beginning server initialization');

const app = express();

console.log('[1] Express app created');

app.use(express.json());
console.log('[2] JSON middleware added');

// Add a middleware that logs all requests
app.use((req, res, next) => {
  console.log(`[REQUEST] ${req.method} ${req.url}`);
  next();
});

console.log('[3] Logging middleware added');

app.get('/health', (req, res) => {
  console.log('[HANDLER] /health GET');
  res.json({ status: 'ok' });
});

console.log('[4] /health route added');

app.get('/test', (req, res) => {
  console.log('[HANDLER] /test GET');
  res.json({ message: 'test' });
});

console.log('[5] /test route added');

const PORT = process.env.PORT || 8888;

console.log(`[6] About to listen on port ${PORT}`);

const server = app.listen(PORT, '127.0.0.1', () => {
  const addr = server.address();
  console.log(`[7] ✅ Server listening on ${addr.address}:${addr.port}`);
});

console.log(`[8] listen() call returned`);

server.on('error', (err) => {
  console.error(`[ERROR] ${err.code}: ${err.message}`);
  process.exit(1);
});

// Keep alive
setInterval(() => {}, 1000);

console.log('[DONE] Server initialization complete');
