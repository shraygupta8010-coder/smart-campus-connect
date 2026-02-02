const { verifyToken } = require('../utils/auth');

// Authentication Middleware
const authenticate = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }

    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Authentication failed' });
  }
};

// Role-Based Authorization Middleware
const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        message: `Access denied. Required roles: ${allowedRoles.join(', ')}` 
      });
    }

    next();
  };
};

// Optional: Check if user is student
const isStudent = (req, res, next) => {
  authorize('student')(req, res, next);
};

// Optional: Check if user is faculty
const isFaculty = (req, res, next) => {
  authorize('faculty')(req, res, next);
};

// Optional: Check if user is admin
const isAdmin = (req, res, next) => {
  authorize('admin')(req, res, next);
};

module.exports = {
  authenticate,
  authorize,
  isStudent,
  isFaculty,
  isAdmin
};
