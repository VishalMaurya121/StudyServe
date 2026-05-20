const express = require('express');
const router = express.Router();
const {
  getVideosByCourse,
  createVideo,
  updateVideo,
  deleteVideo,
} = require('../controllers/videoControllers');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/course/:courseId').get(getVideosByCourse);

router.route('/')
  .post(protect, authorize('instructor', 'admin'), createVideo);

router.route('/:id')
  .put(protect, authorize('instructor', 'admin'), updateVideo)
  .delete(protect, authorize('instructor', 'admin'), deleteVideo);

module.exports = router;