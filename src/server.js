const express = require('express');
const cors = require('cors');
require('express-async-errors');

// Load dotenv in development only
if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
}

// Import database to initialize connection
const supabase = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const complaintRoutes = require('./routes/complaintRoutes');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

// ==================== MIDDLEWARE ====================
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==================== ROUTES ====================
app.use('/api/auth', authRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/complaints', complaintRoutes);
app.use('/api/student', studentRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ 
    message: 'Smart Campus Connect API is running',
    timestamp: new Date().toISOString()
  });
});

// Welcome endpoint
app.get('/api', (req, res) => {
  res.status(200).json({
    message: 'Welcome to Smart Campus Connect API',
    version: '1.0.0',
    college: 'Dronacharya Group of Institutions',
    endpoints: {
      auth: {
        'POST /api/auth/register': 'Register a new user',
        'POST /api/auth/login': 'Login user',
        'GET /api/auth/profile': 'Get user profile (requires token)',
        'PUT /api/auth/profile': 'Update user profile (requires token)',
        'PUT /api/auth/change-password': 'Change password (requires token)'
      },
      complaints: {
        'POST /api/complaints': 'Create a complaint',
        'GET /api/complaints/my-complaints': 'Get my complaints',
        'GET /api/complaints/:id': 'Get specific complaint',
        'GET /api/complaints': 'Get all complaints (admin only)',
        'PUT /api/complaints/:id/response': 'Add response to complaint (admin only)',
        'PUT /api/complaints/:id/status': 'Update complaint status (admin only)',
        'DELETE /api/complaints/:id': 'Delete complaint'
      },
      student: {
        'GET /api/student/dashboard': 'Get student dashboard',
        'GET /api/student/attendance': 'Get student attendance',
        'GET /api/student/assignments': 'Get student assignments',
        'GET /api/student/subjects': 'Get student subjects',
        'PUT /api/student/notifications/:notificationId/read': 'Mark notification as read'
      }
    }
  });
});

// ==================== ERROR HANDLING ====================
// 404 Error Handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found', path: req.path, method: req.method });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
});

// ==================== START SERVER ====================
const PORT = process.env.PORT || 3000;

// On Windows, binding to :: (IPv6) works for both IPv4 and IPv6 connections
// Explicitly specifying IPv4 addresses causes connection failures
const server = app.listen(PORT, () => {
  const addr = server.address();
  console.log(`
╔═══════════════════════════════════════════╗
║   Smart Campus Connect Backend Running    ║
║   College: Dronacharya Group              ║
║   Server: http://localhost:${PORT}            ║
╚═══════════════════════════════════════════╝
  `);
  console.log(`✅ Server listening on ${addr.address || 'IPv6 all interfaces'}:${addr.port}`);
  
  // Keep process alive
  setInterval(() => {}, 1000);
});

server.on('error', (err) => {
  if (err.code === 'EACCES') {
    console.error(`❌ Port ${PORT} requires elevated privileges`);
  } else if (err.code === 'EADDRINUSE') {
    console.error(`❌ Port ${PORT} is already in use`);
  } else {
    console.error(`❌ Server error: ${err.message}`);
  }
  process.exit(1);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection:', reason);
});

module.exports = app;
