const express = require('express');
const router = express.Router();
const { fileComplaint, getMyComplaints } = require('../controllers/complaintController');
const { authenticate } = require('../middleware/auth');

// Line 6 (where the crash happened): Ensure fileComplaint is defined
router.post('/', authenticate, fileComplaint);
router.get('/my', authenticate, getMyComplaints);

module.exports = router;