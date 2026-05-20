
const asyncHandler = require('express-async-handler');
const { Test, Submission } = require('../models/testingModels');

// @desc    Get all tests
// @route   GET /api/v1/tests
// @access  Public
exports.getAllTests = asyncHandler(async (req, res) => {
  const tests = await Test.find({}).populate('courseId', 'title');

  res.status(200).json({
    success: true,
    count: tests.length,
    data: tests,
  });
});

// @desc    Get test by ID
// @route   GET /api/v1/tests/:id
// @access  Public
exports.getTestById = asyncHandler(async (req, res) => {
  const test = await Test.findById(req.params.id).populate('courseId', 'title');

  if (!test) {
    res.status(404);
    throw new Error('Test not found');
  }

  res.status(200).json({
    success: true,
    data: test,
  });
});

// @desc    Get tests by course
// @route   GET /api/v1/tests/course/:courseId
// @access  Public
exports.getTestsByCourse = asyncHandler(async (req, res) => {
  const tests = await Test.find({ courseId: req.params.courseId }).populate('courseId', 'title');

  res.status(200).json({
    success: true,
    count: tests.length,
    data: tests,
  });
});

// @desc    Create new test
// @route   POST /api/v1/tests
// @access  Private/Instructor/Admin
exports.createTest = asyncHandler(async (req, res) => {
  req.body.instructorId = req.user.id;

  const test = await Test.create(req.body);

  res.status(201).json({
    success: true,
    data: test,
  });
});

// @desc    Submit test/assessment
// @route   POST /api/v1/tests/submit
// @access  Private
exports.submitTest = asyncHandler(async (req, res) => {
  const { testId, answers, timeTaken } = req.body;

  // Get the test to check answers
  const test = await Test.findById(testId);
  if (!test) {
    res.status(404);
    throw new Error('Test not found');
  }

  // Calculate score
  let correctAnswers = 0;
  const totalQuestions = test.questions.length;

  answers.forEach((answer, index) => {
    if (test.questions[index] && answer.selectedAnswer === test.questions[index].correctAnswer) {
      correctAnswers++;
    }
  });

  const score = Math.round((correctAnswers / totalQuestions) * 100);
  const passed = score >= test.passingScore;

  // Create submission
  const submission = await Submission.create({
    userId: req.user.id,
    testId,
    answers,
    score,
    passed,
    timeTaken,
  });

  res.status(201).json({
    success: true,
    data: {
      submission,
      score,
      passed,
      correctAnswers,
      totalQuestions,
    },
  });
});

// @desc    Get user's test submissions
// @route   GET /api/v1/submissions/:userId
// @access  Private
exports.getUserSubmissions = asyncHandler(async (req, res) => {
  // Check if user is requesting their own submissions or is admin
  if (req.params.userId !== req.user.id && req.user.role !== 'admin') {
    res.status(401);
    throw new Error('Not authorized to view these submissions');
  }

  const submissions = await Submission.find({ userId: req.params.userId })
    .populate('testId', 'title courseId')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: submissions.length,
    data: submissions,
  });
});

// @desc    Get user profile (legacy endpoint)
// @route   GET /api/v1/users/profile
// @access  Private
exports.getUser = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    data: req.user,
  });
});