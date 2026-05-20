const asyncHandler = require('express-async-handler');
const Course = require('../models/batchModels');

// @desc    Get all courses
// @route   GET /api/v1/courses
// @access  Public
exports.getAllCourses = asyncHandler(async (req, res) => {
  const courses = await Course.find({});
  res.status(200).json({
    success: true,
    count: courses.length,
    data: courses,
  });
});

// @desc    Get single course
// @route   GET /api/v1/courses/:id
// @access  Public
exports.getCourseById = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);

  if (!course) {
    res.status(404);
    throw new Error('Course not found');
  }

  res.status(200).json({
    success: true,
    data: course,
  });
});

// @desc    Create new course
// @route   POST /api/v1/courses
// @access  Private/Instructor/Admin
exports.createCourse = asyncHandler(async (req, res) => {
  req.body.instructorId = req.user.id;
  req.body.instructor = req.user.name;

  const course = await Course.create(req.body);

  res.status(201).json({
    success: true,
    data: course,
  });
});

// @desc    Update course
// @route   PUT /api/v1/courses/:id
// @access  Private/Instructor/Admin
exports.updateCourse = asyncHandler(async (req, res) => {
  let course = await Course.findById(req.params.id);

  if (!course) {
    res.status(404);
    throw new Error('Course not found');
  }

  // Make sure user is course owner
  if (course.instructorId.toString() !== req.user.id && req.user.role !== 'admin') {
    res.status(401);
    throw new Error('User not authorized to update this course');
  }

  course = await Course.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    data: course,
  });
});

// @desc    Delete course
// @route   DELETE /api/v1/courses/:id
// @access  Private/Instructor/Admin
exports.deleteCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);

  if (!course) {
    res.status(404);
    throw new Error('Course not found');
  }

  // Make sure user is course owner
  if (course.instructorId.toString() !== req.user.id && req.user.role !== 'admin') {
    res.status(401);
    throw new Error('User not authorized to delete this course');
  }

  await course.deleteOne();

  res.status(200).json({
    success: true,
    data: {},
  });
});
