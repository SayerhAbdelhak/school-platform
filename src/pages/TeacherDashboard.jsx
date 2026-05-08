import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { useState, useMemo, useEffect } from "react";
import {
  LogOut,
  BookOpen,
  Home,
  Calendar,
  Users,
  ClipboardList,
  User,
  ChevronRight,
  Sparkles,
  AlertCircle,
  FileText,
  Plus,
  Edit2,
  Trash2,
  GraduationCap,
  Clock,
} from "lucide-react";
import { mockClasses, mockGrades, mockEvents, mockStudents } from "../utils/mockData";

// Hook: responsive breakpoint
function useMediaQuery(width) {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= width);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [width]);
  return isDesktop;
}

// Helper: get initials
const getInitials = (name) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase();

// Helper: format date for display
const formatDate = (dateStr) => {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
};

// Helper: get day name
const getDayName = (dateStr) => {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", { weekday: "long" });
};

// Helper: is a date in the next week?
const isInNextWeek = (dateStr) => {
  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay() + 1);
  const endOfNextWeek = new Date(startOfWeek);
  endOfNextWeek.setDate(startOfWeek.getDate() + 14);
  const startOfNextWeek = new Date(startOfWeek);
  startOfNextWeek.setDate(startOfWeek.getDate() + 7);
  const eventDate = new Date(dateStr + "T00:00:00");
  return eventDate >= startOfNextWeek && eventDate <= endOfNextWeek;
};

// Event type config
const EVENT_TYPE_CONFIG = {
  lecture: {
    icon: BookOpen,
    label: "Lecture",
    bgClass: "from-blue-500/30 to-blue-600/20 text-blue-400",
    badgeBg: "bg-blue-500/20",
    badgeText: "text-blue-400",
  },
  exam: {
    icon: AlertCircle,
    label: "Exam",
    bgClass: "from-red-500/30 to-red-600/20 text-red-400",
    badgeBg: "bg-red-500/20",
    badgeText: "text-red-400",
  },
  lab: {
    icon: BookOpen,
    label: "Lab",
    bgClass: "from-purple-500/30 to-purple-600/20 text-purple-400",
    badgeBg: "bg-purple-500/20",
    badgeText: "text-purple-400",
  },
};

const DEFAULT_EVENT_CONFIG = {
  icon: FileText,
  label: "Event",
  bgClass: "from-slate-500/30 to-slate-600/20 text-slate-400",
  badgeBg: "bg-slate-500/20",
  badgeText: "text-slate-400",
};

function getTypeConfig(type) {
  return EVENT_TYPE_CONFIG[type] || DEFAULT_EVENT_CONFIG;
}

// ========== DESKTOP SIDEBAR ==========

function DesktopSidebar({ activeTab, onTabChange, user, onLogout }) {
  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "classes", label: "Classes", icon: Users },
    { id: "exams", label: "Exams", icon: Calendar },
    { id: "grades", label: "Grades", icon: ClipboardList },
  ];

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-slate-900/98 backdrop-blur-lg border-r border-white/5 z-40 flex flex-col">
      {/* Brand */}
      <div className="p-6 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="bg-white/10 p-2 rounded-lg">
            <BookOpen size={22} className="text-white" />
          </div>
          <span className="text-lg font-bold text-white">School Platform</span>
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? "bg-blue-600/20 backdrop-blur-sm text-blue-500"
                  : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
              }`}
            >
              <Icon size={20} />
              <span className="text-sm font-medium">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-[10px]">
              {user?.name?.charAt(0)}
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white truncate">
              {user?.name}
            </p>
            <p className="text-[10px] text-slate-500 capitalize">
              {user?.role}
            </p>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 bg-red-500/20 text-red-400 font-semibold py-2.5 rounded-xl border border-red-500/30 transition-all hover:bg-red-500/30 text-sm"
        >
          <LogOut size={16} />
          Log Out
        </button>
      </div>
    </aside>
  );
}

// ========== MOBILE BOTTOM TAB BAR ==========

function MobileTabBar({ activeTab, onTabChange }) {
  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "classes", label: "Classes", icon: Users },
    { id: "exams", label: "Exams", icon: Calendar },
    { id: "grades", label: "Grades", icon: ClipboardList },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50">
      <div className="absolute inset-0 bg-slate-900/95 backdrop-blur-lg" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="relative flex items-center justify-around py-2 px-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center gap-1.5 py-1.5 px-4 rounded-xl transition-all duration-200 ${
                isActive
                  ? "bg-blue-600/20 backdrop-blur-sm"
                  : "bg-transparent hover:bg-white/5"
              }`}
            >
              <Icon
                size={22}
                className={`transition-colors duration-200 ${
                  isActive ? "text-blue-500" : "text-slate-500"
                }`}
              />
              <span
                className={`text-[10px] font-medium transition-colors duration-200 ${
                  isActive ? "text-blue-500" : "text-slate-500"
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
      <div className="h-safe-bottom bg-slate-900 pointer-events-none" />
    </nav>
  );
}

// ========== SCREENS ==========

function DashboardScreen({ teacherClasses, teacherId }) {
  const upcomingExams = useMemo(() => {
    return mockEvents
      .filter((e) => e.type === "exam" && new Date(e.date) >= new Date())
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .slice(0, 3);
  }, []);

  const recentGrades = useMemo(() => {
    return mockGrades
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);
  }, []);

  const totalStudents = useMemo(() => {
    return new Set(teacherClasses.flatMap((c) => c.students)).size;
  }, [teacherClasses]);

  const getClassName = (classId) => {
    const cls = mockClasses.find((c) => c.id === classId);
    return cls ? cls.name : "Unknown Class";
  };

  return (
    <div className="px-4 pb-24 pt-4">
      {/* Greeting */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">Welcome back!</h2>
        <p className="text-slate-300 text-sm mt-1">
          Here's your teaching overview for this semester.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10 text-center hover:border-white/20 transition-all">
          <BookOpen size={20} className="text-blue-500 mx-auto mb-1" />
          <p className="text-white font-bold text-lg">{teacherClasses.length}</p>
          <p className="text-slate-500 text-[10px]">Classes</p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10 text-center hover:border-white/20 transition-all">
          <Users size={20} className="text-emerald-400 mx-auto mb-1" />
          <p className="text-white font-bold text-lg">{totalStudents}</p>
          <p className="text-slate-500 text-[10px]">Students</p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10 text-center hover:border-white/20 transition-all">
          <GraduationCap size={20} className="text-purple-400 mx-auto mb-1" />
          <p className="text-white font-bold text-lg">{recentGrades.length}</p>
          <p className="text-slate-500 text-[10px]">Grades</p>
        </div>
      </div>

      {/* Your Classes */}
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 mb-6 border border-white/10 hover:border-white/20 transition-all">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold text-lg flex items-center gap-2">
            <BookOpen size={18} />
            Your Classes
          </h3>
          <span className="text-slate-400 text-xs">
            {teacherClasses.length} total
          </span>
        </div>
        <div className="space-y-2">
          {teacherClasses.slice(0, 3).map((cls) => (
            <div
              key={cls.id}
              className="bg-white/5 rounded-xl p-3 flex items-center justify-between hover:bg-white/10 transition-all"
            >
              <div>
                <p className="text-white text-sm font-medium">{cls.name}</p>
                <p className="text-slate-500 text-xs">
                  {cls.students.length} students • {cls.semester}
                </p>
              </div>
              <ChevronRight size={16} className="text-slate-500" />
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Exams */}
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 mb-6 border border-white/10 hover:border-white/20 transition-all">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold text-lg flex items-center gap-2">
            <Calendar size={18} />
            Upcoming Exams
          </h3>
          <span className="text-slate-400 text-xs">
            {upcomingExams.length} scheduled
          </span>
        </div>
        {upcomingExams.length === 0 ? (
          <div className="text-center py-6">
            <Calendar size={36} className="text-slate-500 mx-auto mb-2" />
            <p className="text-slate-400 text-sm">No exams scheduled yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {upcomingExams.map((exam) => {
              const config = getTypeConfig(exam.type);
              const Icon = config.icon;
              return (
                <div
                  key={exam.id}
                  className="bg-gradient-to-r from-red-500/20 to-red-600/10 backdrop-blur-sm rounded-xl p-3 border border-red-500/20 hover:border-red-500/40 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-red-500/20 rounded-lg flex items-center justify-center">
                        <Icon size={16} className="text-red-400" />
                      </div>
                      <div>
                        <p className="text-white font-semibold text-sm">
                          {exam.title}
                        </p>
                        <p className="text-slate-400 text-xs">
                          {getClassName(exam.classId)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white/80 text-xs font-medium">
                        {formatDate(exam.date)}
                      </p>
                      <p className="text-slate-500 text-[10px]">{exam.time}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Recent Grade Entries */}
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold text-lg flex items-center gap-2">
            <GraduationCap size={18} />
            Recent Grade Entries
          </h3>
          <span className="text-slate-400 text-xs">
            {recentGrades.length} recent
          </span>
        </div>
        <div className="space-y-2">
          {recentGrades.slice(0, 4).map((grade) => {
            const percentage = Math.round((grade.score / grade.maxScore) * 100);
            let textColor = "text-emerald-400";
            if (percentage < 60) textColor = "text-red-400";
            else if (percentage < 75) textColor = "text-yellow-400";

            return (
              <div
                key={grade.id}
                className="bg-white/5 rounded-xl p-3 flex items-center justify-between hover:bg-white/10 transition-all"
              >
                <div>
                  <p className="text-white text-sm font-medium">
                    {grade.assignment}
                  </p>
                  <p className="text-slate-500 text-xs">{formatDate(grade.date)}</p>
                </div>
                <span className={`font-bold ${textColor}`}>
                  {grade.score}/{grade.maxScore}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ClassesScreen({ teacherClasses }) {
  const getClassDetails = (classId) => {
    return mockClasses.find((c) => c.id === classId);
  };

  return (
    <div className="px-4 pb-24 pt-4">
      <h2 className="text-2xl font-bold text-white mb-6">My Classes</h2>

      {teacherClasses.length === 0 ? (
        <div className="text-center py-12">
          <Users size={40} className="text-slate-500 mx-auto mb-3" />
          <p className="text-slate-400 text-sm">No classes assigned yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {teacherClasses.map((cls) => (
            <div
              key={cls.id}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/10 hover:border-white/20 transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-white font-semibold text-lg">{cls.name}</h3>
                  <p className="text-slate-400 text-sm">{cls.code}</p>
                </div>
                <div className="text-right">
                  <p className="text-blue-500 font-bold text-lg">
                    {cls.students.length}
                  </p>
                  <p className="text-slate-500 text-xs">Students</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-white/5 rounded-xl p-3 text-center">
                  <p className="text-slate-500 text-xs">Semester</p>
                  <p className="text-white font-semibold text-sm mt-1">
                    {cls.semester}
                  </p>
                </div>
                <div className="bg-white/5 rounded-xl p-3 text-center">
                  <p className="text-slate-500 text-xs">Meeting Time</p>
                  <p className="text-white font-semibold text-sm mt-1">
                    {cls.time || "TBA"}
                  </p>
                </div>
              </div>

              <button className="w-full flex items-center justify-center gap-2 bg-blue-600/20 text-blue-500 font-semibold py-2 rounded-xl border border-blue-500/30 transition-all hover:bg-blue-600/30 text-sm">
                <Users size={16} />
                View Students ({cls.students.length})
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ExamsScreen() {
  const [exams, setExams] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    time: "",
    classId: "",
  });

  const upcomingExams = useMemo(() => {
    return mockEvents
      .filter((e) => e.type === "exam" && new Date(e.date) >= new Date())
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  }, []);

  const pastExams = useMemo(() => {
    return mockEvents
      .filter((e) => e.type === "exam" && new Date(e.date) < new Date())
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);
  }, []);

  const getClassName = (classId) => {
    const cls = mockClasses.find((c) => c.id === classId);
    return cls ? cls.name : "Unknown Class";
  };

  const handleAddExam = (e) => {
    e.preventDefault();
    // In a real app, this would save to backend
    setShowForm(false);
    setFormData({ title: "", date: "", time: "", classId: "" });
  };

  return (
    <div className="px-4 pb-24 pt-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Exam Planning</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-blue-600 text-white font-semibold py-2 px-4 rounded-xl transition-all hover:bg-blue-700 text-sm"
        >
          <Plus size={16} />
          Schedule Exam
        </button>
      </div>

      {/* Add Exam Form */}
      {showForm && (
        <div className="bg-blue-600/20 backdrop-blur-sm rounded-2xl p-5 mb-6 border border-blue-500/30">
          <h3 className="text-white font-semibold mb-4">Schedule New Exam</h3>
          <form onSubmit={handleAddExam} className="space-y-4">
            <div>
              <label className="text-slate-300 text-sm font-medium">
                Exam Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                placeholder="e.g., Midterm Exam"
                className="w-full mt-1 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-slate-300 text-sm font-medium">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className="w-full mt-1 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="text-slate-300 text-sm font-medium">Time</label>
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) =>
                    setFormData({ ...formData, time: e.target.value })
                  }
                  className="w-full mt-1 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
            <div>
              <label className="text-slate-300 text-sm font-medium">Class</label>
              <select
                value={formData.classId}
                onChange={(e) =>
                  setFormData({ ...formData, classId: e.target.value })
                }
                className="w-full mt-1 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-blue-500"
              >
                <option value="">Select a class</option>
                {mockClasses.map((cls) => (
                  <option key={cls.id} value={cls.id}>
                    {cls.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 bg-blue-600 text-white font-semibold py-2 rounded-xl transition-all hover:bg-blue-700"
              >
                Schedule
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 bg-slate-600 text-white font-semibold py-2 rounded-xl transition-all hover:bg-slate-700"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Upcoming Exams */}
      <div className="mb-6">
        <h3 className="text-white font-semibold text-lg mb-4 flex items-center gap-2">
          <Calendar size={18} />
          Upcoming Exams
        </h3>
        {upcomingExams.length === 0 ? (
          <div className="bg-white/5 rounded-xl p-6 text-center">
            <Calendar size={32} className="text-slate-500 mx-auto mb-2" />
            <p className="text-slate-400 text-sm">No upcoming exams scheduled</p>
          </div>
        ) : (
          <div className="space-y-3">
            {upcomingExams.map((exam) => (
              <div
                key={exam.id}
                className="bg-gradient-to-r from-red-500/20 to-red-600/10 backdrop-blur-sm rounded-xl p-4 border border-red-500/20 hover:border-red-500/40 transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-white font-semibold">{exam.title}</h4>
                  <span className="text-red-400 text-xs font-medium">
                    {formatDate(exam.date)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-slate-400 text-sm">
                    {getClassName(exam.classId)} • {exam.time}
                  </p>
                  <div className="flex gap-2">
                    <button className="p-2 bg-white/10 rounded-lg text-slate-400 hover:text-blue-400 transition-all">
                      <Edit2 size={14} />
                    </button>
                    <button className="p-2 bg-white/10 rounded-lg text-slate-400 hover:text-red-400 transition-all">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Past Exams */}
      {pastExams.length > 0 && (
        <div>
          <h3 className="text-white font-semibold text-lg mb-4 flex items-center gap-2">
            <Clock size={18} />
            Past Exams
          </h3>
          <div className="space-y-3">
            {pastExams.map((exam) => (
              <div
                key={exam.id}
                className="bg-white/5 rounded-xl p-4 border border-white/10 hover:border-white/20 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-semibold">{exam.title}</h4>
                    <p className="text-slate-400 text-sm">
                      {getClassName(exam.classId)} • {formatDate(exam.date)}
                    </p>
                  </div>
                  <span className="text-slate-500 text-xs">Completed</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function GradesScreen() {
  const [selectedClass, setSelectedClass] = useState("");
  const [gradeForm, setGradeForm] = useState({
    studentId: "",
    assignmentName: "",
    score: "",
    maxScore: "100",
  });

  const filteredGrades = useMemo(() => {
    if (!selectedClass) return [];
    return mockGrades
      .filter((g) => g.classId === selectedClass)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [selectedClass]);

  const getClassName = (classId) => {
    const cls = mockClasses.find((c) => c.id === classId);
    return cls ? cls.name : "Unknown Class";
  };

  const getStudentName = (studentId) => {
    const student = mockStudents.find((s) => s.id === studentId);
    return student ? student.name : "Unknown Student";
  };

  const handleSubmitGrade = (e) => {
    e.preventDefault();
    // In a real app, this would save to backend
    setGradeForm({
      studentId: "",
      assignmentName: "",
      score: "",
      maxScore: "100",
    });
  };

  return (
    <div className="px-4 pb-24 pt-4">
      <h2 className="text-2xl font-bold text-white mb-6">Grade Entry</h2>

      {/* Select Class */}
      <div className="mb-6">
        <label className="text-slate-300 text-sm font-medium">Select Class</label>
        <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          className="w-full mt-2 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-blue-500"
        >
          <option value="">Choose a class...</option>
          {mockClasses.map((cls) => (
            <option key={cls.id} value={cls.id}>
              {cls.name}
            </option>
          ))}
        </select>
      </div>

      {selectedClass && (
        <>
          {/* Add Grade Form */}
          <div className="bg-blue-600/20 backdrop-blur-sm rounded-2xl p-5 mb-6 border border-blue-500/30">
            <h3 className="text-white font-semibold mb-4">Enter New Grade</h3>
            <form onSubmit={handleSubmitGrade} className="space-y-4">
              <div>
                <label className="text-slate-300 text-sm font-medium">
                  Student
                </label>
                <select
                  value={gradeForm.studentId}
                  onChange={(e) =>
                    setGradeForm({ ...gradeForm, studentId: e.target.value })
                  }
                  className="w-full mt-1 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="">Select student...</option>
                  {mockClasses
                    .find((c) => c.id === selectedClass)
                    ?.students.map((studentId) => (
                      <option key={studentId} value={studentId}>
                        {getStudentName(studentId)}
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label className="text-slate-300 text-sm font-medium">
                  Assignment Name
                </label>
                <input
                  type="text"
                  value={gradeForm.assignmentName}
                  onChange={(e) =>
                    setGradeForm({
                      ...gradeForm,
                      assignmentName: e.target.value,
                    })
                  }
                  placeholder="e.g., Quiz 1"
                  className="w-full mt-1 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-300 text-sm font-medium">
                    Score
                  </label>
                  <input
                    type="number"
                    value={gradeForm.score}
                    onChange={(e) =>
                      setGradeForm({ ...gradeForm, score: e.target.value })
                    }
                    placeholder="Score"
                    className="w-full mt-1 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="text-slate-300 text-sm font-medium">
                    Max Score
                  </label>
                  <input
                    type="number"
                    value={gradeForm.maxScore}
                    onChange={(e) =>
                      setGradeForm({ ...gradeForm, maxScore: e.target.value })
                    }
                    className="w-full mt-1 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white font-semibold py-2 rounded-xl transition-all hover:bg-blue-700"
              >
                Submit Grade
              </button>
            </form>
          </div>

          {/* Grades List */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              {getClassName(selectedClass)} - Recent Grades
            </h3>
            {filteredGrades.length === 0 ? (
              <div className="bg-white/5 rounded-xl p-6 text-center">
                <GraduationCap size={32} className="text-slate-500 mx-auto mb-2" />
                <p className="text-slate-400 text-sm">No grades entered yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredGrades.map((grade) => {
                  const percentage = Math.round(
                    (grade.score / grade.maxScore) * 100
                  );
                  let textColor = "text-emerald-400";
                  if (percentage < 60) textColor = "text-red-400";
                  else if (percentage < 75) textColor = "text-yellow-400";

                  return (
                    <div
                      key={grade.id}
                      className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:border-white/20 transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white font-semibold">
                            {grade.assignment}
                          </p>
                          <p className="text-slate-400 text-sm">
                            {getStudentName(grade.studentId)} •{" "}
                            {formatDate(grade.date)}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className={`font-bold ${textColor}`}>
                            {grade.score}/{grade.maxScore}
                          </p>
                          <p className="text-slate-500 text-xs">{percentage}%</p>
                        </div>
                      </div>
                      <div className="mt-2 w-full bg-white/5 rounded-full h-1.5">
                        <div
                          className={`h-1.5 rounded-full transition-all duration-700 ${
                            percentage >= 75
                              ? "bg-emerald-400"
                              : percentage >= 60
                                ? "bg-yellow-400"
                                : "bg-red-400"
                          }`}
                          style={{ width: `${Math.min(percentage, 100)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function ProfileScreen() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const stats = useMemo(() => {
    const classes = mockClasses.length; // Simplified for demo
    const students = mockStudents.length;
    return { classes, students };
  }, []);

  const handleProfileLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="px-4 pb-24 pt-4">
      <h2 className="text-2xl font-bold text-white mb-6">Profile</h2>

      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 mb-6 text-center hover:border-white/20 hover:bg-white/[0.12] transition-all">
        <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-blue-500/30 shadow-lg shadow-blue-500/10">
          <span className="text-white font-bold text-2xl">
            {getInitials(user?.name || "")}
          </span>
        </div>
        <h3 className="text-white font-bold text-xl">{user?.name}</h3>
        <p className="text-slate-400 text-sm capitalize">{user?.role}</p>
        <p className="text-slate-500 text-xs mt-1">{user?.email}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10 text-center">
          <BookOpen size={20} className="text-blue-500 mx-auto mb-1" />
          <p className="text-white font-bold text-lg">{stats.classes}</p>
          <p className="text-slate-500 text-[10px]">Classes</p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10 text-center">
          <Users size={20} className="text-emerald-400 mx-auto mb-1" />
          <p className="text-white font-bold text-lg">{stats.students}</p>
          <p className="text-slate-500 text-[10px]">Students</p>
        </div>
      </div>

      <button
        onClick={handleProfileLogout}
        className="w-full bg-red-500/20 backdrop-blur-sm text-red-400 font-semibold py-4 rounded-2xl border border-red-500/30 transition-all hover:bg-red-500/30 hover:border-red-500/50 flex items-center justify-center gap-2"
      >
        <LogOut size={18} /> Log Out
      </button>
    </div>
  );
}

// ========== MAIN EXPORT ==========

export default function TeacherDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");
  const isDesktop = useMediaQuery(1024);

  // Get teacher's classes
  const teacherClasses = useMemo(
    () => mockClasses.filter((c) => c.teacherId === user?.id),
    [user?.id]
  );

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <DashboardScreen teacherClasses={teacherClasses} teacherId={user?.id} />
        );
      case "classes":
        return <ClassesScreen teacherClasses={teacherClasses} />;
      case "exams":
        return <ExamsScreen />;
      case "grades":
        return <GradesScreen />;
      default:
        return (
          <DashboardScreen teacherClasses={teacherClasses} teacherId={user?.id} />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 relative">
      {/* Top Status Bar */}
      <div className="h-14 bg-slate-900/50 backdrop-blur-sm flex items-center justify-between px-6 border-b border-white/5 relative z-40">
        <div className="flex items-center gap-3">
          <div className="bg-white/10 p-1.5 rounded-lg">
            <BookOpen size={20} className="text-white" />
          </div>
          <h1 className="text-lg font-bold text-white">School Platform</h1>
        </div>
        {!isDesktop && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-[10px]">
                {user?.name?.charAt(0)}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div
        className={`pt-2 ${
          isDesktop ? "ml-64 min-h-[calc(100vh-3.5rem)]" : "pb-20"
        }`}
      >
        {renderContent()}
      </div>

      {/* Desktop Sidebar */}
      {isDesktop && (
        <DesktopSidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          user={user}
          onLogout={logout}
        />
      )}

      {/* Mobile Bottom Tab Bar */}
      {!isDesktop && (
        <MobileTabBar activeTab={activeTab} onTabChange={setActiveTab} />
      )}
    </div>
  );
}
