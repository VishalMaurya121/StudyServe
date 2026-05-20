const express = require("express");
const {
  getAllTests,
  getTestById,
  getTestsByCourse,
  createTest,
  submitTest,
  getUserSubmissions,
  getUser,
} = require("../controllers/testingController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes
router.get("/tests", getAllTests);
router.get("/tests/:id", getTestById);
router.get("/tests/course/:courseId", getTestsByCourse);

// Protected routes
router.post("/tests", protect, authorize('instructor', 'admin'), createTest);
router.post("/tests/submit", protect, submitTest);
router.get("/submissions/:userId", protect, getUserSubmissions);
router.get("/users", protect, getUser); // Backward compatibility

module.exports = router;