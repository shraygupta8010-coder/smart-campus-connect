const express = require('express');
const { 
  createComplaint,
  getMyComplaints,
  getAllComplaints,
  getComplaint,
  addResponse,
  updateStatus,
  deleteComplaint
} = require('../controllers/complaintController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// Protected Routes - All users
router.post('/', authenticate, createComplaint);
router.get('/my-complaints', authenticate, getMyComplaints);
router.get('/:id', authenticate, getComplaint);

// Admin Only Routes
router.get('/', authenticate, authorize('admin'), getAllComplaints);
router.put('/:id/response', authenticate, authorize('admin'), addResponse);
router.put('/:id/status', authenticate, authorize('admin'), updateStatus);

// Delete Route - Creator or Admin
router.delete('/:id', authenticate, deleteComplaint);

module.exports = router;
