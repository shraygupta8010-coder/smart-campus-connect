const express = require('express');
const cors = require('cors');
require('express-async-errors');
require('dotenv').config();

console.log('Starting test server...');

try {
  // Import database to initialize connection
  console.log('About to import db...');
  const supabase = require('./src/config/db');
  console.log('DB imported successfully');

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

  // Health check endpoint
  app.get('/health', (req, res) => {
    console.log('Health endpoint called');
    try {
      res.status(200).json({ 
        message: 'Smart Campus Connect API is running',
        timestamp: new Date().toISOString()
      });
      console.log('Health response sent');
    } catch (err) {
      console.error('Error in health endpoint:', err);
    }
  });

  // Global Error Handler
  app.use((err, req, res, next) => {
    console.error('Error caught by global handler:', err);
    try {
      res.status(err.status || 500).json({
        message: err.message || 'Internal Server Error',
      });
    } catch (e) {
      console.error('Error sending error response:', e);
    }
  });

  // Handle unhandled errors
  process.on('uncaughtException', (err) => {
    console.error('UNCAUGHT EXCEPTION:', err);
    process.exit(1);
  });

  process.on('unhandledRejection', (reason, promise) => {
    console.error('UNHANDLED REJECTION:', reason);
  });

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on 0.0.0.0:${PORT}`);
  });
} catch (err) {
  console.error('Fatal error during startup:', err);
  process.exit(1);
}
