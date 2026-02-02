const express = require('express');
const router = express.Router();
const { getAllEvents, registerForEvent } = require('../controllers/eventController');
const { authenticate } = require('../middleware/auth');

// Public route to see events (or add authenticate if you want it private)
router.get('/', getAllEvents);

// Protected route to join an event
router.post('/register', authenticate, registerForEvent);

module.exports = router;