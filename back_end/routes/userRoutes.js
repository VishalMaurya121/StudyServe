const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  getUserProfile,
  getUser,
  getUserById,
  enrollCourse,
} = require('../controllers/userControllers');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', protect, getUserProfile);

// Admin only routes
router.get('/', protect, authorize('admin'), getUser);
router.get('/:id', protect, authorize('admin'), getUserById);

// Student/User routes
router.post('/enroll', protect, enrollCourse);

module.exports = router;
