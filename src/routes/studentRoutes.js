const express = require('express');
const {
  getDashboard,
  getAttendance,
  getAssignments,
  getSubjects,
  markNotificationRead
} = require('../controllers/studentController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// All protected routes - Student only
router.get('/dashboard', authenticate, authorize('student'), getDashboard);
router.get('/attendance', authenticate, authorize('student'), getAttendance);
router.get('/assignments', authenticate, authorize('student'), getAssignments);
router.get('/subjects', authenticate, authorize('student'), getSubjects);
router.put('/notifications/:notificationId/read', authenticate, authorize('student'), markNotificationRead);

module.exports = router;
