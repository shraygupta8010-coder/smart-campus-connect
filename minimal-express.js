const express = require('express');
const app = express();

console.log('[1] Express app created');

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

console.log('[2] Route registered');

const PORT = 8080;
const server = app.listen(PORT, '127.0.0.1', () => {
  const addr = server.address();
  console.log(`✅ Express server listening on ${addr.address}:${addr.port}`);
});

server.on('error', (err) => {
  console.error(`❌ Error: ${err.code} - ${err.message}`);
  process.exit(1);
});

setInterval(() => {}, 1000);
