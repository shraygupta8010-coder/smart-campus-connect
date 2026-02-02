const express = require('express');
const router = express.Router();
// Destructure the EXACT names from the controller
const { getDocuments, uploadDocument } = require('../controllers/documentController');
const { authenticate } = require('../middleware/auth');

// Make sure getDocuments is NOT undefined here
router.get('/', authenticate, getDocuments);
router.post('/upload', authenticate, uploadDocument);

module.exports = router;