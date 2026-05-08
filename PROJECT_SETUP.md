# School Platform - Frontend Project

A modern, interactive school management platform built with React, Tailwind CSS, and Vite. This project demonstrates a multi-role authentication system with role-based dashboards (Student, Teacher, Admin).

## 🚀 Project Setup Complete!

### Technology Stack
- **React 19** - Latest React version with modern hooks
- **Vite** - Lightning-fast build tool and dev server
- **Tailwind CSS 4** - Utility-first CSS framework
- **React Router v7** - Client-side routing
- **Lucide React** - Beautiful, customizable icons
- **FullCalendar** - Advanced calendar functionality
- **Recharts** - Chart and visualization library

### 📁 Project Structure

```
school-platform/
├── src/
│   ├── pages/                    # Page components for each role
│   │   ├── LoginPage.jsx        # Beautiful login with role selection
│   │   ├── StudentDashboard.jsx
│   │   ├── TeacherDashboard.jsx
│   │   └── AdminDashboard.jsx
│   ├── components/               # Reusable components (ready for features)
│   │   ├── Layout/
│   │   ├── Student/
│   │   ├── Teacher/
│   │   ├── Admin/
│   │   └── Common/
│   ├── context/                  # React Context for state management
│   │   └── AuthContext.jsx      # Authentication & user state
│   ├── hooks/                    # Custom React hooks
│   │   └── useAuth.js           # useAuth hook for accessing auth state
│   ├── utils/                    # Utility functions
│   │   └── mockData.js          # Mock data (users, classes, grades, events)
│   ├── styles/                   # Global styles (folder ready)
│   ├── App.jsx                   # Main app with routing
│   ├── main.jsx                  # React entry point
│   └── index.css                 # Tailwind & custom styles
├── package.json
└── vite.config.js
```

## 🔐 Authentication System

The project uses **React Context API** for managing user authentication and app state. No backend needed!

### Demo Credentials

| Role    | Email                | Password     |
|---------|----------------------|--------------|
| Student | ahmed@student.com    | student123   |
| Teacher | sarah@teacher.com    | teacher123   |
| Admin   | admin@school.com     | admin123     |

### Mock Data Included

- **3 Demo Students** with enrolled classes
- **2 Demo Teachers** with teaching assignments
- **1 Admin Account**
- **4 Mock Classes** with schedules
- **6 Mock Grades** for different assignments
- **4 Mock Calendar Events** (lectures, exams, labs, discussions)

## 🛠️ Getting Started

### Development Server
```bash
npm run dev
```
Visit `http://localhost:5173/` in your browser.

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 📝 Login Page Features

✅ Beautiful gradient design with animations  
✅ Role-based tab selection (Student/Teacher/Admin)  
✅ One-click demo account login  
✅ Password visibility toggle  
✅ Error handling and loading states  
✅ Responsive design (mobile-friendly)  
✅ Demo credentials displayed for reference  

## 🎯 Next Steps - Your Features!

After you define what each user type needs, we'll build:

1. **Student Dashboard** - Your vision for student features
2. **Teacher Dashboard** - Your vision for teacher features
3. **Admin Dashboard** - Your vision for admin features

Currently, placeholder dashboards exist for each role. When you're ready, describe what you want each role to see/do, and we'll implement it!

## 🎨 Design Notes

- All components use **Tailwind CSS 4** (latest syntax)
- Consistent color scheme: Blue/Purple gradient
- Icons from **Lucide React** (search "lucide-react icons" for options)
- Fully responsive and mobile-ready
- Smooth animations and transitions

## 📚 Key Files to Know

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main app with routing setup |
| `src/context/AuthContext.jsx` | Auth state & user data management |
| `src/hooks/useAuth.js` | Hook to access auth anywhere in the app |
| `src/utils/mockData.js` | All mock data for demo users and content |
| `src/pages/LoginPage.jsx` | The login interface |

## 🔄 State Management Flow

```
AuthProvider (Context)
├── Provides user state
├── Provides login/logout functions
├── Provides mock data (classes, grades, events)
└── Wrapped around entire app

→ Any component can use `useAuth()` hook to access this data
```

## 💡 Tips for Building Features

1. **Import useAuth in any component**: `import { useAuth } from '../hooks/useAuth'`
2. **Access current user**: `const { user, logout } = useAuth()`
3. **Use mock data**: `const { mockClasses, mockGrades, mockEvents } = useAuth()`
4. **Add new mock data**: Edit `src/utils/mockData.js`
5. **Create new pages**: Add component to `src/pages/`, route it in `App.jsx`

## ⚙️ Available Scripts

- `npm run dev` - Start dev server with hot reload
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

---

**Ready to build your features?** Tell me what each user role should see and do! 🎓
