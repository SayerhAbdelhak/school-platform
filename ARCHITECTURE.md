# 📊 Project Structure & Architecture

## File Tree

```
school-platform/
│
├── src/
│   ├── pages/
│   │   ├── LoginPage.jsx          ← Beautiful login interface
│   │   ├── StudentDashboard.jsx   ← Placeholder (your features here)
│   │   ├── TeacherDashboard.jsx   ← Placeholder (your features here)
│   │   └── AdminDashboard.jsx     ← Placeholder (your features here)
│   │
│   ├── components/                ← Reusable components (folders ready)
│   │   ├── Student/               ← Student-specific components
│   │   ├── Teacher/               ← Teacher-specific components
│   │   ├── Admin/                 ← Admin-specific components
│   │   ├── Layout/                ← Navbar, Sidebar, etc.
│   │   └── Common/                ← Shared components (Table, Modal, etc.)
│   │
│   ├── context/
│   │   └── AuthContext.jsx        ← Authentication & state management
│   │
│   ├── hooks/
│   │   └── useAuth.js             ← Custom hook to access auth
│   │
│   ├── utils/
│   │   └── mockData.js            ← All mock data
│   │
│   ├── styles/                    ← Global styles folder (ready)
│   │
│   ├── assets/                    ← Images, icons, etc.
│   │
│   ├── App.jsx                    ← Main app with routing
│   ├── main.jsx                   ← React entry point
│   └── index.css                  ← Tailwind + custom styles
│
├── public/                        ← Static files
├── package.json                   ← Dependencies
├── vite.config.js                 ← Vite configuration
│
└── Documentation/
    ├── PROJECT_SETUP.md           ← Full setup guide
    ├── LOGIN_GUIDE.md             ← Login testing guide
    ├── SETUP_SUMMARY.md           ← Quick summary
    ├── QUICK_REFERENCE.md         ← Code examples
    └── ARCHITECTURE.md            ← This file
```

---

## Data Flow Diagram

```
┌─────────────────────────────────────────────────────────┐
│              App.jsx (Entry Point)                      │
│         ↓                                               │
│    Wraps entire app with AuthProvider                   │
└─────────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────────┐
│         AuthContext (State Management)                  │
│                                                         │
│  Stores:                                                │
│  • Current user                                         │
│  • Mock data (classes, grades, events)                  │
│  • Login/logout functions                               │
└─────────────────────────────────────────────────────────┘
                        ↓
        ┌───────────────┼───────────────┐
        ↓               ↓               ↓
    LoginPage      StudentDashboard  TeacherDashboard  AdminDashboard
        │               │               │                  │
        └───────────────┴───────────────┴──────────────────┘
                        ↓
            Any component using useAuth()
                        ↓
        Access user, mock data, logout function
```

---

## Component Hierarchy

```
App
├── LoginPage
│   ├── Email Input
│   ├── Password Input
│   ├── Role Tabs
│   └── Demo Buttons
│
├── StudentDashboard
│   ├── Navbar
│   │   ├── Title
│   │   └── Logout Button
│   └── Main Content (Your Features Here)
│       ├── Grades View
│       ├── Calendar View
│       ├── Class Schedule
│       └── etc.
│
├── TeacherDashboard
│   ├── Navbar
│   │   ├── Title
│   │   └── Logout Button
│   └── Main Content (Your Features Here)
│       ├── Grade Entry
│       ├── Student List
│       ├── Class Schedule
│       └── etc.
│
└── AdminDashboard
    ├── Navbar
    │   ├── Title
    │   └── Logout Button
    └── Main Content (Your Features Here)
        ├── User Management
        ├── Class Management
        ├── Assignment System
        └── etc.
```

---

## How to Build a Feature

### Step 1: Create Component File
```jsx
// src/components/Student/GradesView.jsx
import { useAuth } from '../../hooks/useAuth';

export default function GradesView() {
  const { user, mockGrades } = useAuth();
  // Your code here
}
```

### Step 2: Import in Dashboard
```jsx
// src/pages/StudentDashboard.jsx
import GradesView from '../components/Student/GradesView';

export default function StudentDashboard() {
  return (
    <div>
      <GradesView />
    </div>
  );
}
```

### Step 3: Style with Tailwind
```jsx
<div className="bg-white rounded-lg shadow-md p-6">
  {/* Your content */}
</div>
```

---

## Authentication Flow

```
1. User visits http://localhost:5173/
   └─> Redirected to /login

2. User enters credentials on LoginPage
   └─> Calls useAuth().login(email, password)

3. AuthContext validates credentials
   └─> Checks mockUsers array

4. If valid:
   └─> Sets user state in AuthContext
       └─> LoginPage auto-redirects to role dashboard

5. Dashboard components can now:
   └─> Call useAuth() to get user data
       └─> Access mockClasses, mockGrades, mockEvents

6. User clicks Logout
   └─> Calls useAuth().logout()
       └─> Redirects to /login
```

---

## State Management Pattern

```
┌──────────────────────────────────────────┐
│   React Context (AuthContext)            │
│                                          │
│   user = {                               │
│     id: 'student1',                      │
│     name: 'Ahmed Hassan',                │
│     role: 'student',                     │
│     enrolledClasses: ['class1', ...]     │
│   }                                      │
│                                          │
│   mockClasses = [...]                    │
│   mockGrades = [...]                     │
│   mockEvents = [...]                     │
│                                          │
│   login(email, password)                 │
│   logout()                               │
└──────────────────────────────────────────┘
        ↑
        │
  useAuth() hook
        ↑
        │
 Any component can call this
 and get access to all state
```

---

## Example: Building Student Grades Feature

```jsx
// src/components/Student/GradesView.jsx
import { useAuth } from '../../hooks/useAuth';

export default function GradesView() {
  const { user, mockGrades, mockClasses } = useAuth();
  
  // Filter grades for this student
  const studentGrades = mockGrades.filter(g => g.studentId === user.id);
  
  // Get class names for context
  const getClassName = (classId) => {
    return mockClasses.find(c => c.id === classId)?.name;
  };
  
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Your Grades</h2>
      
      <div className="grid gap-4">
        {studentGrades.map(grade => (
          <div key={grade.id} 
               className="bg-white p-4 rounded-lg shadow hover:shadow-lg">
            <h3 className="font-bold">{getClassName(grade.classId)}</h3>
            <p className="text-sm text-gray-600">{grade.assignment}</p>
            <p className="text-lg font-bold text-blue-600">
              {grade.score}/{grade.maxScore}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// Then import in StudentDashboard:
// import GradesView from '../components/Student/GradesView';
// <GradesView />
```

---

## Available Data Structures

### User Object
```javascript
{
  id: 'student1',
  name: 'Ahmed Hassan',
  email: 'ahmed@student.com',
  role: 'student', // 'student' | 'teacher' | 'admin'
  enrolledClasses: ['class1', 'class2'],
  // Teachers have this instead:
  teachingClasses: ['class1', 'class2']
}
```

### Class Object
```javascript
{
  id: 'class1',
  name: 'Mathematics 101',
  code: 'MATH101',
  teacher: 'teacher1',
  semester: 'Fall 2024',
  students: ['student1', 'student2'],
  schedule: [
    { day: 'Monday', time: '09:00 AM', duration: '1.5 hours' },
    { day: 'Wednesday', time: '09:00 AM', duration: '1.5 hours' }
  ]
}
```

### Grade Object
```javascript
{
  id: 'grade1',
  studentId: 'student1',
  classId: 'class1',
  assignment: 'Midterm Exam',
  score: 85,
  maxScore: 100,
  date: '2024-10-15',
  weight: 30
}
```

### Event Object
```javascript
{
  id: 'event1',
  classId: 'class1',
  title: 'Mathematics Lecture',
  date: '2024-11-11',
  time: '09:00 AM',
  type: 'lecture' // 'lecture' | 'exam' | 'lab' | 'discussion'
}
```

---

## Common Patterns

### Filter User's Classes
```jsx
const myClasses = mockClasses.filter(cls =>
  user.enrolledClasses?.includes(cls.id)
);
```

### Get Teacher's Students
```jsx
const students = [];
mockClasses
  .filter(cls => cls.teacher === user.id)
  .forEach(cls => {
    cls.students.forEach(studentId => {
      const student = mockUsers.find(u => u.id === studentId);
      if (student && !students.find(s => s.id === studentId)) {
        students.push(student);
      }
    });
  });
```

### Get Grades for Class
```jsx
const classGrades = mockGrades.filter(g => g.classId === classId);
```

### Calculate Average Grade
```jsx
const average = grades.reduce((sum, g) => sum + g.score, 0) / grades.length;
```

---

## Styling Approach

Use **Tailwind CSS 4** - modern, utility-first CSS:

```jsx
// ✅ Good - Tailwind classes
<div className="bg-white rounded-lg shadow-md hover:shadow-lg 
                p-6 border-l-4 border-blue-600 transition-all">

// ✅ Good - Responsive
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

// ✅ Good - Gradients
<button className="bg-gradient-to-r from-blue-600 to-purple-600 
                   hover:shadow-lg text-white px-4 py-2 rounded">

// ✅ Good - Interactive
<button className="bg-blue-600 hover:bg-blue-700 
                   transition-colors cursor-pointer">
```

---

## Available Icons (Lucide React)

Import any icon from lucide-react:

```jsx
import { 
  Calendar, BookOpen, Users, BarChart3,
  Settings, LogOut, Plus, Edit, Trash2,
  Eye, EyeOff, Mail, Lock, AlertCircle,
  CheckCircle, XCircle, Clock, MapPin,
  Phone, User, Home, Menu, X
} from 'lucide-react';

<Calendar size={20} className="text-blue-600" />
```

Browse all icons at: https://lucide.dev/

---

## Next Steps

1. **Test the login** with demo credentials
2. **Look at mock data** in `mockData.js`
3. **Read QUICK_REFERENCE.md** for code examples
4. **Tell me what features** you want for each role
5. **I'll build them!** 🚀

---

**Your foundation is ready. Tell me what you want to build!** 🎓
