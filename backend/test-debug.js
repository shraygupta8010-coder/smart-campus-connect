const express = require('express');
const cors = require('cors');
require('express-async-errors');
require('dotenv').config();

console.log('[1] Dependencies loaded');

// Import database to initialize connection  
const supabase = require('./src/config/db');

console.log('[2] Supabase loaded');

const authRoutes = require('./src/routes/authRoutes');
const complaintRoutes = require('./src/routes/complaintRoutes');
const studentRoutes = require('./src/routes/studentRoutes');

console.log('[3] Routes loaded');

const app = express();

console.log('[4] Express app created');

// Minimal middleware
app.use(express.json());

console.log('[5] Middleware added');

// Register routes
app.use('/api/auth', authRoutes);
app.use('/api/complaints', complaintRoutes);
app.use('/api/student', studentRoutes);

console.log('[6] Routes registered');

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

console.log('[7] Health endpoint added');

const PORT = process.env.PORT || 8080;

console.log(`[8] About to call listen() on port ${PORT}`);

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`[9] listen() callback called`);
  const addr = server.address();
  console.log(`✅ Server listening on ${addr.address}:${addr.port}`);
});

console.log(`[10] listen() call returned`);

server.on('clientError', (err) => {
  console.error(`❌ Client error: ${err.code} - ${err.message}`);
});

server.on('listening', () => {
  console.log(`[LISTENING EVENT]`);
});

server.on('close', () => {
  console.log(`[CLOSE EVENT]`);
});

server.once('error', (err) => {
  console.error(`❌ Server error: ${err.code} - ${err.message}`);
  process.exit(1);
});

setInterval(() => {}, 1000);
