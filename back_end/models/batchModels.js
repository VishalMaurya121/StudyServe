const mongoose = require('mongoose');

const moduleSchema = new mongoose.Schema({
  title: String,
  lessons: Number,
  duration: String,
  description: String
});

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a course title'],
      trim: true,
    },
    subtitle: {
      type: String,
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
    },
    overview: {
      type: String,
    },
    instructor: {
      type: String,
      required: [true, 'Please add an instructor name'],
    },
    instructorBio: {
      type: String,
    },
    instructorImage: {
      type: String,
    },
    instructorId: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: true,
    },
    category: {
      type: String,
      required: [true, 'Please add a category'],
    },
    level: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      default: 'Beginner',
    },
    duration: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    originalPrice: {
      type: Number,
    },
    rating: {
      type: Number,
      default: 0,
    },
    reviews: {
      type: Number,
      default: 0,
    },
    students: {
      type: Number,
      default: 0,
    },
    image: {
      type: String,
      default: 'no-photo.jpg',
    },
    whatYouWillLearn: [String],
    requirements: [String],
    targetAudience: [String],
    modules: [moduleSchema],
    lessonsCount: {
      type: Number,
      default: 0,
    },
    startDate: {
      type: Date,
    },
    status: {
      type: String,
      enum: ['Active', 'Draft', 'Archived'],
      default: 'Active',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Course', courseSchema);
