const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true,
  },
  options: [String],
  correctAnswer: {
    type: String,
    required: true,
  },
  explanation: String,
});

const testSchema = new mongoose.Schema(
  {
    courseId: {
      type: mongoose.Schema.ObjectId,
      ref: 'Course',
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: String,
    questions: [questionSchema],
    timeLimit: {
      type: Number, // in minutes
      default: 30,
    },
    difficulty: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      default: 'Beginner',
    },
    passingScore: {
      type: Number,
      default: 70,
    },
    instructorId: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const submissionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: true,
    },
    testId: {
      type: mongoose.Schema.ObjectId,
      ref: 'Test',
      required: true,
    },
    answers: [{
      questionIndex: Number,
      selectedAnswer: String,
    }],
    score: {
      type: Number,
      required: true,
    },
    passed: {
      type: Boolean,
      default: false,
    },
    timeTaken: Number, // in minutes
  },
  {
    timestamps: true,
  }
);

module.exports = {
  Test: mongoose.model('Test', testSchema),
  Submission: mongoose.model('Submission', submissionSchema),
};
