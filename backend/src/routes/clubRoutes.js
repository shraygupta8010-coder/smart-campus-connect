const express = require('express');
const router = express.Router();
const { getAllClubs, joinClub } = require('../controllers/clubController');
const { authenticate } = require('../middleware/auth'); // Ensure this matches your middleware file name

// Get list of all clubs
router.get('/', authenticate, getAllClubs);

// Join a specific club
router.post('/join', authenticate, joinClub);

module.exports = router;