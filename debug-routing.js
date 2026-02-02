const express = require('express');
require('dotenv').config();

const app = express();

app.use(express.json());

// Test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Test endpoint works' });
});

// Post route
app.post('/api/auth/login', (req, res) => {
  res.json({ message: 'Login endpoint works', body: req.body });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found', path: req.path, method: req.method });
});

const PORT = 5001;
app.listen(PORT, '127.0.0.1', () => {
  console.log(`Debug server listening on ${PORT}`);
});
