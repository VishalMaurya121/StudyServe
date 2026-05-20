# StudyServe - Professional Learning Platform

A comprehensive MERN (MongoDB, Express, React, Node.js) stack learning platform built with professional standards and best practices.

## Overview

StudyServe is a full-featured online learning platform where users can:
- Browse and enroll in courses across various categories
- Track their learning progress with real-time dashboards
- Take assessments and earn certificates
- Interact with instructors
- Manage their complete learning journey

## Tech Stack

### Frontend
- React 19 with Hooks
- Vite (Modern build tool)
- Tailwind CSS (Utility-first styling)
- React Router v7 (Client-side routing)
- Lucide React (Icon library)
- ES6+ JavaScript

### Backend
- Node.js with Express
- Mock data models (Ready for MongoDB integration)
- RESTful API architecture
- CORS for cross-origin requests
- Environment-based configuration

## Features

### 1. Home Page
✅ Professional hero section
✅ Featured courses carousel
✅ Statistics dashboard
✅ Why choose us section
✅ Student testimonials
✅ Call-to-action buttons

### 2. Courses Catalog
✅ Browse all courses
✅ Search functionality
✅ Category filtering
✅ Level-based filtering
✅ Price range filtering
✅ Sort options (popular, rating, price)
✅ Course cards with ratings
✅ Responsive grid layout

### 3. Course Details
✅ Complete course information
✅ Instructor profile
✅ Curriculum overview
✅ What you'll learn section
✅ Prerequisites
✅ Student reviews with ratings
✅ Course highlights
✅ Enrollment functionality

### 4. Student Dashboard
✅ Enrolled courses with progress
✅ Progress tracking visualization
✅ Completed courses
✅ Test results and scores
✅ Continue learning buttons
✅ Resources download
✅ Instructor messaging

### 5. About Page
✅ Company story
✅ Team member profiles
✅ Core values section
✅ Milestones timeline
✅ Key statistics

### 6. Contact & Support
✅ Contact form with validation
✅ Multiple contact methods
✅ Office locations
✅ FAQ section
✅ Support hours information

### 7. Navigation
✅ Sticky navigation bar
✅ Mobile hamburger menu
✅ Responsive design
✅ Quick access links

### 8. Footer
✅ Social media links
✅ Quick navigation
✅ Contact information
✅ Category links
✅ Legal links

## Project Structure

```
StudyServe/
├── back_end/
│   ├── controllers/
│   │   ├── userControllers.js      # User management
│   │   ├── batchControllers.js     # Course/batch management
│   │   └── testingController.js    # Assessment handling
│   ├── models/
│   │   ├── userModels.js           # User data model
│   │   ├── batchModels.js          # Course data model
│   │   └── testingModels.js        # Test data model
│   ├── routes/
│   │   ├── userRoutes.js
│   │   ├── batchRoutes.js
│   │   └── testingRoutes.js
│   ├── .env                        # Environment config
│   ├── server.js                   # Express app
│   └── package.json
│
└── front_end/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx          # Navigation component
    │   │   ├── Footer.jsx          # Footer component
    │   │   └── Sidebar.jsx         # Filter sidebar
    │   ├── pages/
    │   │   ├── Home.jsx            # Landing page
    │   │   ├── Courses.jsx         # Course listing
    │   │   ├── CourseDetail.jsx    # Course details
    │   │   ├── MyBatches.jsx       # Student dashboard
    │   │   ├── About.jsx           # About page
    │   │   └── Contact.jsx         # Contact page
    │   ├── utils/
    │   │   ├── api.js              # API service
    │   │   ├── constants.js        # Constants
    │   │   └── hooks.js            # Custom hooks
    │   ├── App.jsx                 # Main component
    │   ├── App.css                 # Global styles
    │   ├── main.jsx                # Entry point
    │   └── index.css               # Tailwind config
    ├── .env                        # Frontend config
    ├── package.json
    └── vite.config.js
```

## Installation & Setup

### Prerequisites
- Node.js v14 or higher
- npm or yarn
- Git

### Backend Setup

```bash
cd back_end

# Install dependencies
npm install

# Add CORS package
npm install cors

# Start development server
npm run dev
```

Backend runs on `http://localhost:4004`

### Frontend Setup

```bash
cd front_end

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend runs on `http://localhost:5173`

## API Endpoints

### Courses API
```
GET    /api/v1/courses              # Get all courses
GET    /api/v1/courses/:id          # Get course by ID
GET    /api/v1/courses/category/:category  # Get by category
GET    /api/v1/courses/search?q=    # Search courses
POST   /api/v1/courses              # Create course
```

### Users API
```
GET    /api/v1/users                # Get all users
GET    /api/v1/users/:id            # Get user by ID
POST   /api/v1/users                # Create user
POST   /api/v1/users/enroll         # Enroll in course
```

### Tests API
```
GET    /api/v1/tests                # Get all tests
GET    /api/v1/tests/:id            # Get test by ID
GET    /api/v1/tests/course/:courseId  # Get tests by course
POST   /api/v1/tests/submit         # Submit test
GET    /api/v1/submissions/:userId  # Get user submissions
```

## Custom Hooks

Located in `src/utils/hooks.js`:

### useAsync
Handles async data fetching with loading and error states

### useForm
Manages form state and validation

### useLocalStorage
Persists state to localStorage

### useDebounce
Debounces values for search inputs

## Styling

- **Tailwind CSS** utility-first framework
- **Responsive Design** with mobile-first approach
- **Color Scheme**: Red (#DC2626) primary, Gray neutrals
- **Typography**: Professional hierarchy
- **Spacing**: 4px base unit (Tailwind default)

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Build & Deployment

### Production Build

```bash
cd front_end
npm run build
npm run preview
```

## License

MIT License - Feel free to use this project

## Author

StudyServe Development Team

---

**Happy Learning with StudyServe!** 🚀
