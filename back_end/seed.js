const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const Course = require('./models/batchModels');
const User = require('./models/userModels');
 
require('dotenv').config();
    
// Connect to database
connectDB();

const seedData = async () => {
  try {
    // Create a dummy course
    const dummyCourse = new Course({
      title: 'Introduction to React',
      subtitle: 'Learn the basics of React.js',
      description: 'This course covers the fundamentals of React, including components, state, props, and hooks.',
      overview: 'A comprehensive introduction to building user interfaces with React.',
      instructor: 'John Doe',
      instructorBio: 'Experienced web developer with 5+ years in React.',
      instructorImage: 'john-doe.jpg',
      instructorId: new mongoose.Types.ObjectId(), // Dummy ID
      category: 'Web Development',
      level: 'Beginner',
      duration: '4 weeks',
      price: 99,
      originalPrice: 149,
      rating: 4.5,
      reviews: 25,
      students: 150,
      image: 'react-course.jpg',
      whatYouWillLearn: [
        'Understand React components',
        'Manage state and props',
        'Use React hooks',
        'Build interactive UIs'
      ],
      requirements: [
        'Basic knowledge of HTML, CSS, and JavaScript'
      ],
      targetAudience: [
        'Beginners in web development',
        'Anyone interested in learning React'
      ],
      modules: [
        {
          title: 'Getting Started with React',
          lessons: 5,
          duration: '2 hours',
          description: 'Introduction to React and setting up the environment.'
        },
        {
          title: 'Components and JSX',
          lessons: 8,
          duration: '3 hours',
          description: 'Learn about components, JSX, and rendering.'
        }
      ],
      lessonsCount: 13,
      startDate: new Date('2026-06-01'),
      status: 'Active'
    });

    await dummyCourse.save();
    console.log('Dummy course created:', dummyCourse.title);

    // Find or create a dummy user
    let dummyUser = await User.findOne({ email: 'student@example.com' });
    if (!dummyUser) {
      dummyUser = new User({
        name: 'Dummy Student',
        email: 'student@example.com',
        password: 'password123',
        role: 'student',
        enrolledCourses: []
      });
      await dummyUser.save();
      console.log('Dummy user created:', dummyUser.name);
    }

    // Enroll the user in the course (create a batch)
    if (!dummyUser.enrolledCourses.includes(dummyCourse._id)) {
      dummyUser.enrolledCourses.push(dummyCourse._id);
      await dummyUser.save();
      console.log('User enrolled in course (batch created)');
    } else {
      console.log('User already enrolled');
    }

    console.log('Seeding completed successfully');
    process.exit();
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedData();