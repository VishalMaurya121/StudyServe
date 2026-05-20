# StudyServe Development Guide

## Architecture Overview

```
Frontend (React + Tailwind)
    ↓ (API Calls)
Backend (Express + Node.js)
    ↓ (Returns JSON)
Mock Data Models
    ↓ (Future: MongoDB)
```

## Frontend Architecture

### Component Hierarchy

```
App.jsx
├── Navbar (Layout)
│   ├── Home Page
│   │   └── Footer
│   ├── Courses Page
│   │   ├── Sidebar
│   │   └── Footer
│   ├── CourseDetail Page
│   │   └── Footer
│   ├── MyBatches Page
│   │   └── Footer
│   ├── About Page
│   │   └── Footer
│   └── Contact Page
│       └── Footer
```

### State Management Pattern

Each page manages its own state:
```javascript
const [data, setData] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
```

Custom hook alternative:
```javascript
const { data, loading, error } = useAsync(() => courseAPI.getAll());
```

### API Communication Pattern

```
Component → api.js → fetch() → Backend
   ↓
setData() → Re-render with new data
```

## Backend Architecture

### Route Organization

```
server.js (Main Entry)
├── /api/v1
│   ├── /courses (batchRoutes)
│   │   ├── GET /              → getAllCourses
│   │   ├── GET /:id           → getCourseById
│   │   ├── GET /search        → searchCourses
│   │   └── POST /             → createCourse
│   ├── /users (userRoutes)
│   │   ├── GET /              → getUser
│   │   ├── GET /:id           → getUserById
│   │   ├── POST /             → createUser
│   │   └── POST /enroll       → enrollCourse
│   └── /tests (testingRoutes)
│       ├── GET /              → getAllTests
│       ├── GET /:id           → getTestById
│       ├── POST /submit       → submitTest
│       └── GET /submissions   → getUserSubmissions
```

### Controller Pattern

Each controller follows this pattern:
```javascript
exports.methodName = (req, res) => {
  try {
    // Logic here
    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
```

### Model Pattern (Mock Data)

```javascript
class ModelName {
  constructor() {
    this.items = [/* initial data */];
  }
  
  getAll() { /* ... */ }
  getById(id) { /* ... */ }
  create(data) { /* ... */ }
  update(id, data) { /* ... */ }
  delete(id) { /* ... */ }
}

module.exports = new ModelName();
```

## Styling System

### Tailwind CSS Usage

```jsx
// Responsive classes
<div className="md:grid md:grid-cols-2 lg:grid-cols-3">

// State classes
<button className="hover:bg-red-700 focus:ring-2 active:scale-95">

// Utilities
<div className="flex items-center justify-between gap-4 p-6">
```

### Color Palette

```
Primary:   text-red-600   / bg-red-600
Hover:     text-red-700   / bg-red-700
Light:     text-red-100   / bg-red-100
Text:      text-gray-900  (headings)
           text-gray-600  (body)
           text-gray-400  (placeholders)
```

## Common Patterns

### Form Handling

```javascript
const { values, handleChange, handleSubmit } = useForm(
  { name: '', email: '' },
  async (values) => {
    await userAPI.create(values);
  }
);

<input name="name" value={values.name} onChange={handleChange} />
```

### Data Fetching

```javascript
const { data, loading, error } = useAsync(() => courseAPI.getAll());

if (loading) return <Spinner />;
if (error) return <Error msg={error} />;
return <CourseList courses={data} />;
```

### Filtering & Sorting

```javascript
const filtered = courses
  .filter(c => c.category === selectedCategory)
  .filter(c => c.price <= maxPrice)
  .sort((a, b) => b.rating - a.rating);
```

## Adding New Features

### Add New Page

1. Create `src/pages/NewPage.jsx`
2. Add route in `App.jsx`:
   ```jsx
   <Route path="/new" element={<NewPage />} />
   ```
3. Link in Navbar/Footer
4. Include Footer component

### Add New API Endpoint

**Backend:**
1. Add to controller:
   ```javascript
   exports.newMethod = (req, res) => { /* ... */ };
   ```
2. Add to route:
   ```javascript
   route.get('/new', newMethod);
   ```

**Frontend:**
1. Add to `api.js`:
   ```javascript
   export const newAPI = {
     getAll: () => apiCall('/new')
   };
   ```
2. Use in component:
   ```javascript
   const { data } = await newAPI.getAll();
   ```

### Add New Component

1. Create `src/components/NewComponent.jsx`
2. Export default
3. Import where needed:
   ```jsx
   import NewComponent from '../components/NewComponent';
   ```

## Performance Tips

1. **Use React.memo for pure components**
   ```javascript
   export default React.memo(CourseCard);
   ```

2. **Debounce search inputs**
   ```javascript
   const debouncedQuery = useDebounce(searchQuery, 500);
   ```

3. **Lazy load routes**
   ```javascript
   const CourseDetail = lazy(() => import('./pages/CourseDetail'));
   ```

4. **Cache API responses**
   ```javascript
   const cache = new Map();
   if (cache.has(key)) return cache.get(key);
   ```

## Testing Checklist

- [ ] All links working
- [ ] All buttons functional
- [ ] Search filters work
- [ ] Sorting works
- [ ] Responsive on mobile
- [ ] No console errors
- [ ] Forms submit
- [ ] API calls succeed

## Environment Setup

### .env Files

**Backend:**
```
PORT_NO=4004
NODE_ENV=development
```

**Frontend:**
```
VITE_API_URL=http://localhost:4004/api/v1
```

## Useful Commands

```bash
# Start backend
cd back_end && npm run dev

# Start frontend
cd front_end && npm run dev

# Build frontend
cd front_end && npm run build

# Preview build
cd front_end && npm run preview

# Lint check
cd front_end && npm run lint
```

## Error Handling

### API Errors
```javascript
try {
  const data = await courseAPI.getAll();
} catch (error) {
  console.error('Failed to fetch:', error);
  setError('Unable to load courses');
}
```

### Form Errors
```javascript
if (!values.email) {
  setErrors({ email: 'Email required' });
}
```

## Future Integration Points

### Database (MongoDB)
- Replace mock models with Mongoose schemas
- Add data validation
- Implement indexes

### Authentication
- Add JWT tokens
- Implement login/signup
- Protect routes

### Payment
- Integrate Stripe/PayPal
- Handle transactions
- Generate invoices

### Notifications
- Email notifications
- In-app notifications
- SMS alerts

---

**Happy Coding!** 💻

Last Updated: 2025
