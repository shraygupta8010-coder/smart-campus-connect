const express = require('express');
require('dotenv').config();

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, '::', () => {
  const addr = server.address();
  console.log(`Server listening on ${JSON.stringify(addr)}`);
});

// Explicitly set ipv6Only to false to allow IPv4 connections
server.once('listening', () => {
  try {
    server._server.setsockopt(41, 27, 0); // IPV6_V6ONLY = 0
    console.log('IPv6Only disabled');
  } catch (e) {
    console.error('Could not disable IPv6Only:', e.message);
  }
});

setInterval(() => {}, 1000);
