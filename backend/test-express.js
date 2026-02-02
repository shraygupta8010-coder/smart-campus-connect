const express = require('express');
const app = express();

app.get('/test', (req, res) => {
  res.json({ message: 'Test works' });
});

const server = app.listen(6000);  // No host specified - let Express choose

server.on('listening', () => {
  console.log('Express server listening');
  const addr = server.address();
  console.log('Address:', addr);
});

server.on('error', (err) => {
  console.error('Server error:', err);
});

// Keep alive
setInterval(() => {}, 30000);
