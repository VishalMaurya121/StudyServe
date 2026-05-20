const asyncHandler = require('express-async-handler');
const Video = require('../models/videoModels');
const Course = require('../models/batchModels');

// @desc    Get all videos for a course
// @route   GET /api/v1/videos/course/:courseId
// @access  Public
exports.getVideosByCourse = asyncHandler(async (req, res) => {
  const videos = await Video.find({ courseId: req.params.courseId });

  res.status(200).json({
    success: true,
    count: videos.length,
    data: videos,
  });
});

// @desc    Create new video
// @route   POST /api/v1/videos
// @access  Private/Instructor/Admin
exports.createVideo = asyncHandler(async (req, res) => {
  // Check if course exists
  const course = await Course.findById(req.body.courseId);
  if (!course) {
    res.status(404);
    throw new Error('Course not found');
  }

  // Check if user is the instructor or admin
  if (course.instructorId.toString() !== req.user.id && req.user.role !== 'admin') {
    res.status(401);
    throw new Error('User not authorized to add videos to this course');
  }

  req.body.instructorId = req.user.id;

  const video = await Video.create(req.body);

  res.status(201).json({
    success: true,
    data: video,
  });
});

// @desc    Update video
// @route   PUT /api/v1/videos/:id
// @access  Private/Instructor/Admin
exports.updateVideo = asyncHandler(async (req, res) => {
  let video = await Video.findById(req.params.id);

  if (!video) {
    res.status(404);
    throw new Error('Video not found');
  }

  // Check authorization
  if (video.instructorId.toString() !== req.user.id && req.user.role !== 'admin') {
    res.status(401);
    throw new Error('User not authorized to update this video');
  }

  video = await Video.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    data: video,
  });
});

// @desc    Delete video
// @route   DELETE /api/v1/videos/:id
// @access  Private/Instructor/Admin
exports.deleteVideo = asyncHandler(async (req, res) => {
  const video = await Video.findById(req.params.id);

  if (!video) {
    res.status(404);
    throw new Error('Video not found');
  }

  // Check authorization
  if (video.instructorId.toString() !== req.user.id && req.user.role !== 'admin') {
    res.status(401);
    throw new Error('User not authorized to delete this video');
  }

  await video.deleteOne();

  res.status(200).json({
    success: true,
    data: {},
  });
});