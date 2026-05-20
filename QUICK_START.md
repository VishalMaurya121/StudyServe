# StudyServe - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Backend Setup

```bash
# Navigate to backend
cd back_end

# Install dependencies
npm install

# Start the server
npm run dev
```

**Expected Output:**
```
Server is running on port 4004...
```

### Step 2: Frontend Setup (New Terminal)

```bash
# Navigate to frontend
cd front_end

# Install dependencies
npm install

# Start development server
npm run dev
```

**Expected Output:**
```
VITE v... ready in ... ms

Local:    http://localhost:5173/
```

### Step 3: Open in Browser

Go to: **http://localhost:5173**

## 📍 Page Navigation

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with hero and featured courses |
| Courses | `/courses` | Browse all courses with filters |
| Course Detail | `/course/:id` | Single course information |
| My Dashboard | `/my-batches` | Student learning progress |
| About | `/about` | Company information |
| Contact | `/contact` | Contact form and FAQs |

## 🎓 Features to Test

### Home Page
- ✅ Click "Explore Courses" to go to courses page
- ✅ View featured courses
- ✅ See student testimonials
- ✅ Read about StudyServe

### Courses Page
- ✅ **Search**: Type in search box to find courses
- ✅ **Filter by Category**: Click category buttons
- ✅ **Sort**: Select sorting option (Popular, Rating, Price)
- ✅ **View Details**: Click any course card to see details

### Course Detail
- ✅ View full course information
- ✅ See instructor profile
- ✅ Check curriculum
- ✅ Read student reviews
- ✅ Click "Enroll Now" button

### My Dashboard
- ✅ **Enrolled Tab**: See enrolled courses and progress
- ✅ **Completed Tab**: View finished courses
- ✅ **Test Results**: Check test scores and status

### About Page
- ✅ Read company story
- ✅ Meet the team
- ✅ View milestones

### Contact Page
- ✅ Fill out contact form
- ✅ See FAQ answers
- ✅ View contact info

## 🛠️ Development Tips

### Making Changes

All changes auto-reload thanks to Vite HMR:

```bash
# Edit any file in src/
# Changes appear immediately in browser
```

### Check Network Requests

1. Open Browser DevTools (F12)
2. Go to Network tab
3. Make requests to see API calls

### Update Environment

Edit `front_end/.env`:
```
VITE_API_URL=http://localhost:4004/api/v1
```

## 📊 API Testing

### Get All Courses
```bash
curl http://localhost:4004/api/v1/courses
```

### Get Specific Course
```bash
curl http://localhost:4004/api/v1/courses/1
```

### Search Courses
```bash
curl "http://localhost:4004/api/v1/courses/search?q=React"
```

### Get All Tests
```bash
curl http://localhost:4004/api/v1/tests
```

## 🔍 Debugging

### If Port is Already in Use

**For Backend (4004):**
```bash
# Find process
lsof -i :4004

# Kill it
kill -9 <PID>
```

**For Frontend (5173):**
```bash
lsof -i :5173
kill -9 <PID>
```

### Clear Cache & Reinstall

```bash
# Backend
cd back_end
rm -rf node_modules package-lock.json
npm install
npm run dev

# Frontend
cd front_end
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Check Errors in Console

1. Backend - Check terminal output
2. Frontend - Check browser DevTools Console (F12)

## 📱 Responsive Testing

Press `F12` in browser and:

1. Click device toggle (top-left)
2. Select **iPhone 12** to test mobile
3. Resize browser to test responsive

## 🎨 Customization

### Change Brand Colors

Edit any page and change `text-red-600` to desired color:
- `text-blue-600`
- `text-green-600`
- `text-purple-600`

### Add New Course

Edit `src/pages/Courses.jsx` and add to `mockCourses` array

### Update Content

All content is in JSX files - just edit and save!

## 📚 File Structure Quick Reference

```
Main Pages:        src/pages/
Components:        src/components/
Utils:            src/utils/
Backend API:      back_end/
```

## ✅ Project Complete Checklist

- ✅ All 6 pages implemented
- ✅ All components responsive
- ✅ API endpoints ready
- ✅ Mock data available
- ✅ Styling complete
- ✅ Documentation done

## 🚀 Next Steps

1. **Test all pages** - Click through each section
2. **Try features** - Use search, filters, sorting
3. **Check responsiveness** - Test on mobile view
4. **Review code** - Understand structure
5. **Plan database** - Prepare for MongoDB
6. **Add auth** - Implement login/signup

## 📞 Need Help?

- Check `README.md` for detailed docs
- Review component comments
- Check browser console for errors
- Look at `src/utils/api.js` for API methods

---

**Happy Learning with StudyServe!** 🎓

Last Updated: 2025
