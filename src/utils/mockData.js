// Mock Users
export const mockUsers = [
  {
    id: 'student1',
    name: 'Ahmed Hassan',
    email: 'ahmed@student.com',
    role: 'student',
    password: 'student123',
    enrolledClasses: ['class1', 'class2', 'class3'],
  },
  {
    id: 'student2',
    name: 'Fatima Mohamed',
    email: 'fatima@student.com',
    role: 'student',
    password: 'student123',
    enrolledClasses: ['class1', 'class4'],
  },
  {
    id: 'teacher1',
    name: 'Dr. Sarah Smith',
    email: 'sarah@teacher.com',
    role: 'teacher',
    password: 'teacher123',
    teachingClasses: ['class1', 'class2'],
  },
  {
    id: 'teacher2',
    name: 'Mr. John Brown',
    email: 'john@teacher.com',
    role: 'teacher',
    password: 'teacher123',
    teachingClasses: ['class3', 'class4'],
  },
  {
    id: 'admin1',
    name: 'Admin User',
    email: 'admin@school.com',
    role: 'admin',
    password: 'admin123',
  },
];

// Mock Students (extracted from mockUsers)
export const mockStudents = [
  {
    id: 'student1',
    name: 'Ahmed Hassan',
    email: 'ahmed@student.com',
    role: 'student',
  },
  {
    id: 'student2',
    name: 'Fatima Mohamed',
    email: 'fatima@student.com',
    role: 'student',
  },
];

// Mock Classes
export const mockClasses = [
  {
    id: 'class1',
    name: 'Mathematics 101',
    code: 'MATH101',
    teacherId: 'teacher1',
    teacher: 'teacher1',
    semester: 'Fall 2024',
    time: '09:00 AM (MWF)',
    students: ['student1', 'student2'],
    schedule: [
      { day: 'Monday', time: '09:00 AM', duration: '1.5 hours' },
      { day: 'Wednesday', time: '09:00 AM', duration: '1.5 hours' },
      { day: 'Friday', time: '10:00 AM', duration: '1 hour' },
    ],
  },
  {
    id: 'class2',
    name: 'Physics 101',
    code: 'PHYS101',
    teacherId: 'teacher1',
    teacher: 'teacher1',
    semester: 'Fall 2024',
    time: '02:00 PM (TTh)',
    students: ['student1'],
    schedule: [
      { day: 'Tuesday', time: '02:00 PM', duration: '1.5 hours' },
      { day: 'Thursday', time: '02:00 PM', duration: '1.5 hours' },
    ],
  },
  {
    id: 'class3',
    name: 'Chemistry 101',
    code: 'CHEM101',
    teacherId: 'teacher2',
    teacher: 'teacher2',
    semester: 'Fall 2024',
    time: '02:00 PM (MWF)',
    students: ['student1'],
    schedule: [
      { day: 'Monday', time: '02:00 PM', duration: '1.5 hours' },
      { day: 'Wednesday', time: '02:00 PM', duration: '1.5 hours' },
    ],
  },
  {
    id: 'class4',
    name: 'Biology 101',
    code: 'BIO101',
    teacherId: 'teacher2',
    teacher: 'teacher2',
    semester: 'Fall 2024',
    time: '10:00 AM (TTh)',
    students: ['student2'],
    schedule: [
      { day: 'Tuesday', time: '10:00 AM', duration: '2 hours' },
      { day: 'Friday', time: '11:00 AM', duration: '1.5 hours' },
    ],
  },
];

// Mock Grades
export const mockGrades = [
  {
    id: 'grade1',
    studentId: 'student1',
    classId: 'class1',
    assignment: 'Midterm Exam',
    score: 85,
    maxScore: 100,
    date: '2024-10-15',
    weight: 30,
  },
  {
    id: 'grade2',
    studentId: 'student1',
    classId: 'class1',
    assignment: 'Quiz 1',
    score: 92,
    maxScore: 100,
    date: '2024-10-05',
    weight: 10,
  },
  {
    id: 'grade3',
    studentId: 'student1',
    classId: 'class1',
    assignment: 'Homework 1',
    score: 88,
    maxScore: 100,
    date: '2024-09-28',
    weight: 20,
  },
  {
    id: 'grade4',
    studentId: 'student2',
    classId: 'class4',
    assignment: 'Midterm Exam',
    score: 78,
    maxScore: 100,
    date: '2024-10-16',
    weight: 30,
  },
  {
    id: 'grade5',
    studentId: 'student2',
    classId: 'class4',
    assignment: 'Lab Report',
    score: 95,
    maxScore: 100,
    date: '2024-10-10',
    weight: 25,
  },
  {
    id: 'grade6',
    studentId: 'student1',
    classId: 'class2',
    assignment: 'Final Project',
    score: 90,
    maxScore: 100,
    date: '2024-10-20',
    weight: 40,
  },
];

// Mock Calendar Events
export const mockEvents = [
  {
    id: 'event1',
    classId: 'class1',
    title: 'Mathematics Lecture',
    date: '2024-11-11',
    time: '09:00 AM',
    type: 'lecture',
  },
  {
    id: 'event2',
    classId: 'class1',
    title: 'Midterm Exam',
    date: '2024-11-20',
    time: '10:00 AM',
    type: 'exam',
  },
  {
    id: 'event3',
    classId: 'class2',
    title: 'Physics Lab',
    date: '2024-11-12',
    time: '02:00 PM',
    type: 'lab',
  },
  {
    id: 'event4',
    classId: 'class3',
    title: 'Chemistry Discussion',
    date: '2024-11-13',
    time: '02:00 PM',
    type: 'discussion',
  },
];

// Demo login credentials
export const demoCredentials = [
  {
    role: 'Student',
    email: 'ahmed@student.com',
    password: 'student123',
  },
  {
    role: 'Teacher',
    email: 'sarah@teacher.com',
    password: 'teacher123',
  },
  {
    role: 'Admin',
    email: 'admin@school.com',
    password: 'admin123',
  },
];
