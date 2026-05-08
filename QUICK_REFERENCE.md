# 🔧 Developer Quick Reference

## 📚 Quick Copy-Paste Examples

### Example 1: Access User Info in Any Component

```jsx
import { useAuth } from '../hooks/useAuth';

export default function MyComponent() {
  const { user } = useAuth();

  return (
    <div>
      <h1>Welcome, {user.name}!</h1>
      <p>Role: {user.role}</p>
      <p>ID: {user.id}</p>
    </div>
  );
}
```

---

### Example 2: Get User's Classes

```jsx
import { useAuth } from '../hooks/useAuth';

export default function ClassList() {
  const { user, mockClasses } = useAuth();

  // Get only classes this student is enrolled in
  const myClasses = mockClasses.filter(cls =>
    user.enrolledClasses?.includes(cls.id)
  );

  return (
    <ul>
      {myClasses.map(cls => (
        <li key={cls.id}>
          {cls.name} ({cls.code})
        </li>
      ))}
    </ul>
  );
}
```

---

### Example 3: Display Grades for Current Student

```jsx
import { useAuth } from '../hooks/useAuth';

export default function GradesList() {
  const { user, mockGrades } = useAuth();

  // Get grades for this student
  const myGrades = mockGrades.filter(g => g.studentId === user.id);

  return (
    <table>
      <thead>
        <tr>
          <th>Assignment</th>
          <th>Score</th>
          <th>Percentage</th>
        </tr>
      </thead>
      <tbody>
        {myGrades.map(grade => (
          <tr key={grade.id}>
            <td>{grade.assignment}</td>
            <td>{grade.score}/{grade.maxScore}</td>
            <td>{((grade.score / grade.maxScore) * 100).toFixed(1)}%</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
```

---

### Example 4: Logout Button

```jsx
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';

export default function LogoutButton() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 bg-red-600 hover:bg-red-700 
                 text-white px-4 py-2 rounded-lg transition-colors"
    >
      <LogOut size={18} />
      Logout
    </button>
  );
}
```

---

### Example 5: Display Teacher's Students

```jsx
import { useAuth } from '../hooks/useAuth';

export default function TeacherStudents() {
  const { user, mockClasses, mockUsers } = useAuth();

  // Get classes this teacher teaches
  const myClasses = mockClasses.filter(cls => cls.teacher === user.id);

  // Get all students from those classes
  const myStudents = [];
  myClasses.forEach(cls => {
    cls.students.forEach(studentId => {
      const student = mockUsers.find(u => u.id === studentId);
      if (student && !myStudents.find(s => s.id === studentId)) {
        myStudents.push(student);
      }
    });
  });

  return (
    <div>
      <h2>My Students ({myStudents.length})</h2>
      <ul>
        {myStudents.map(student => (
          <li key={student.id}>{student.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

---

### Example 6: Beautiful Card Component

```jsx
export default function ClassCard({ class: cls }) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg 
                    transition-shadow p-6 border-l-4 border-blue-600">
      <h3 className="text-lg font-bold text-gray-800">{cls.name}</h3>
      <p className="text-sm text-gray-600">{cls.code}</p>
      <p className="mt-2 text-sm text-gray-700">
        📅 {cls.semester}
      </p>
      <div className="mt-4">
        <button className="bg-blue-600 hover:bg-blue-700 text-white 
                          px-4 py-2 rounded-lg transition-colors">
          View Details
        </button>
      </div>
    </div>
  );
}
```

---

### Example 7: Form with Tailwind Styling

```jsx
export default function GradeForm() {
  const [score, setScore] = useState('');

  return (
    <form className="bg-white rounded-lg shadow-md p-6 space-y-4">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Score
        </label>
        <input
          type="number"
          value={score}
          onChange={(e) => setScore(e.target.value)}
          placeholder="Enter score"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg
                     focus:outline-none focus:ring-2 focus:ring-blue-500
                     focus:border-transparent transition-all"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600
                   hover:shadow-lg text-white font-bold py-2 rounded-lg
                   transition-all"
      >
        Submit Score
      </button>
    </form>
  );
}
```

---

### Example 8: Conditional Rendering by Role

```jsx
import { useAuth } from '../hooks/useAuth';

export default function Dashboard() {
  const { user } = useAuth();

  if (user.role === 'student') {
    return <StudentDashboard />;
  } else if (user.role === 'teacher') {
    return <TeacherDashboard />;
  } else if (user.role === 'admin') {
    return <AdminDashboard />;
  }
}
```

---

### Example 9: Using Lucide Icons

```jsx
import { 
  Calendar, 
  BookOpen, 
  Users, 
  BarChart3,
  Settings,
  LogOut 
} from 'lucide-react';

export default function Sidebar() {
  return (
    <nav className="space-y-2">
      <NavItem icon={<Calendar size={20} />} label="Calendar" />
      <NavItem icon={<BookOpen size={20} />} label="Classes" />
      <NavItem icon={<Users size={20} />} label="Students" />
      <NavItem icon={<BarChart3 size={20} />} label="Grades" />
      <NavItem icon={<Settings size={20} />} label="Settings" />
      <NavItem icon={<LogOut size={20} />} label="Logout" />
    </nav>
  );
}
```

---

## 📊 Available Mock Data Structure

```javascript
// User Object
{
  id: 'student1',
  name: 'Ahmed Hassan',
  email: 'ahmed@student.com',
  role: 'student', // 'student' | 'teacher' | 'admin'
  enrolledClasses: ['class1', 'class2'],
  // or for teacher:
  teachingClasses: ['class1', 'class2']
}

// Class Object
{
  id: 'class1',
  name: 'Mathematics 101',
  code: 'MATH101',
  teacher: 'teacher1',
  semester: 'Fall 2024',
  students: ['student1', 'student2'],
  schedule: [
    { day: 'Monday', time: '09:00 AM', duration: '1.5 hours' }
  ]
}

// Grade Object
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

// Event Object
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

## 🎯 Common Tasks Checklist

- [ ] Access current user info → `const { user } = useAuth()`
- [ ] Get user's classes → Filter `mockClasses` by `user.enrolledClasses`
- [ ] Get user's grades → Filter `mockGrades` by `user.id`
- [ ] Logout user → `logout()` then `navigate('/login')`
- [ ] Style component → Use Tailwind className utilities
- [ ] Add icon → Import from `lucide-react`
- [ ] Create form → Use example 7 as template
- [ ] Handle role differences → Use conditional rendering

---

## 🚀 Pro Tips

1. **Always import useAuth at the top of component:**
   ```jsx
   import { useAuth } from '../hooks/useAuth';
   ```

2. **Use destructuring for cleaner code:**
   ```jsx
   const { user, logout, mockClasses, mockGrades, mockEvents } = useAuth();
   ```

3. **Filter data efficiently:**
   ```jsx
   const result = mockClasses.filter(cls => condition);
   ```

4. **Use optional chaining for safety:**
   ```jsx
   user?.enrolledClasses?.includes(cls.id) // Won't break if undefined
   ```

5. **Combine data sources:**
   ```jsx
   const classesWithGrades = mockClasses.map(cls => ({
     ...cls,
     grades: mockGrades.filter(g => g.classId === cls.id)
   }));
   ```

---

**Copy these examples into your components and customize as needed!** 💪
