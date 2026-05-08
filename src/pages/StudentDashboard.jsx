import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { useState, useMemo, useEffect } from "react";
import {
  LogOut,
  BookOpen,
  Home,
  Calendar,
  GraduationCap,
  User,
  Clock,
  ChevronRight,
  Sparkles,
  AlertCircle,
  FileText,
  FlaskConical,
  MessageSquare,
} from "lucide-react";
import { mockClasses, mockGrades, mockEvents } from "../utils/mockData";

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

// Helper: find nearest exam date
const getNearestExamDate = (events) => {
  const examEvents = events
    .filter((e) => e.type === "exam")
    .sort((a, b) => new Date(a.date) - new Date(b.date));
  return examEvents.length > 0 ? examEvents[0] : null;
};

// Helper: count down to a date
const getCountdown = (dateStr) => {
  const now = new Date();
  const target = new Date(dateStr + "T00:00:00");
  const diff = target - now;
  if (diff <= 0)
    return { days: 0, hours: 0, minutes: 0, seconds: 0, past: true };
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  return { days, hours, minutes, seconds, past: false };
};

// Event type config (professional icons + labels, no emojis)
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
    icon: FlaskConical,
    label: "Lab",
    bgClass: "from-purple-500/30 to-purple-600/20 text-purple-400",
    badgeBg: "bg-purple-500/20",
    badgeText: "text-purple-400",
  },
  discussion: {
    icon: MessageSquare,
    label: "Discussion",
    bgClass: "from-emerald-500/30 to-emerald-600/20 text-emerald-400",
    badgeBg: "bg-emerald-500/20",
    badgeText: "text-emerald-400",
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
    { id: "calendar", label: "Calendar", icon: Calendar },
    { id: "grades", label: "Grades", icon: GraduationCap },
    { id: "profile", label: "Profile", icon: User },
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
    { id: "calendar", label: "Calendar", icon: Calendar },
    { id: "grades", label: "Grades", icon: GraduationCap },
    { id: "profile", label: "Profile", icon: User },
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

function DashboardScreen({ events, grades, studentId }) {
  const nextWeekEvents = useMemo(
    () =>
      events
        .filter((e) => isInNextWeek(e.date))
        .sort((a, b) => new Date(a.date) - new Date(b.date)),
    [events],
  );

  const latestGrades = useMemo(
    () =>
      grades.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5),
    [grades],
  );

  const nearestExam = useMemo(() => getNearestExamDate(events), [events]);
  const [countdown, setCountdown] = useState(
    nearestExam ? getCountdown(nearestExam.date) : null,
  );

  useEffect(() => {
    if (!nearestExam) return;
    const interval = setInterval(() => {
      setCountdown(getCountdown(nearestExam.date));
    }, 1000);
    return () => clearInterval(interval);
  }, [nearestExam]);

  const getClassName = (classId) => {
    const cls = mockClasses.find((c) => c.id === classId);
    return cls ? cls.name : "Unknown Class";
  };

  const getGradeClass = (classId) => {
    const cls = mockClasses.find((c) => c.id === classId);
    return cls ? cls.code : "";
  };

  return (
    <div className="px-4 pb-24 pt-4">
      {/* Greeting */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">Hey there!</h2>
        <p className="text-slate-300 text-sm mt-1">
          Here is what is coming up and how you are doing.
        </p>
      </div>

      {/* Exam Countdown Card */}
      {nearestExam && countdown && (
        <div className="bg-gradient-to-br from-blue-600/90 to-blue-800/90 rounded-2xl p-5 mb-6 shadow-lg shadow-blue-500/20 border border-blue-500/20">
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle size={20} className="text-white" />
            <span className="text-white/90 text-sm font-medium">
              Next Exam: {nearestExam.title}
            </span>
          </div>
          <p className="text-white/70 text-xs mb-3">
            {getClassName(nearestExam.classId)} - {formatDate(nearestExam.date)}
          </p>
          {!countdown.past ? (
            <div className="flex gap-3">
              {[
                { value: countdown.days, label: "Days" },
                { value: countdown.hours, label: "Hours" },
                { value: countdown.minutes, label: "Mins" },
                { value: countdown.seconds, label: "Secs" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex-1 bg-white/15 backdrop-blur-sm rounded-xl p-3 text-center border border-white/10"
                >
                  <p className="text-2xl font-bold text-white">
                    {String(item.value).padStart(2, "0")}
                  </p>
                  <p className="text-white/60 text-xs mt-0.5">{item.label}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-white font-semibold">Exam is today!</p>
          )}
        </div>
      )}

      {/* Next Week Calendar */}
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 mb-6 border border-white/10 hover:border-white/20 transition-all">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold text-lg flex items-center gap-2">
            <Calendar size={18} />
            Next Week
          </h3>
          <span className="text-slate-400 text-xs">
            {nextWeekEvents.length} event
            {nextWeekEvents.length !== 1 && "s"}
          </span>
        </div>

        {nextWeekEvents.length === 0 ? (
          <div className="text-center py-8">
            <Calendar size={40} className="text-slate-500 mx-auto mb-3" />
            <p className="text-slate-400 text-sm">No events next week</p>
          </div>
        ) : (
          <div className="space-y-3">
            {nextWeekEvents.map((event) => {
              const clsName = getClassName(event.classId);
              const config = getTypeConfig(event.type);
              const Icon = config.icon;

              return (
                <div
                  key={event.id}
                  className={`bg-gradient-to-r ${config.bgClass} backdrop-blur-sm rounded-xl p-4 border border-white/5`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 ${config.badgeBg} rounded-lg flex items-center justify-center`}
                      >
                        <Icon size={16} className={config.badgeText} />
                      </div>
                      <div>
                        <p className="text-white font-semibold text-sm">
                          {event.title}
                        </p>
                        <p className="text-slate-400 text-xs">
                          {clsName} - {event.time}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white/80 text-xs font-medium">
                        {formatDate(event.date)}
                      </p>
                      <p className="text-slate-500 text-[10px] mt-0.5">
                        {getDayName(event.date)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Latest Grades */}
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 mb-6 border border-white/10 hover:border-white/20 transition-all">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold text-lg flex items-center gap-2">
            <GraduationCap size={18} />
            Latest Grades
          </h3>
          <span className="text-slate-400 text-xs">
            {latestGrades.length} recent
          </span>
        </div>

        {latestGrades.length === 0 ? (
          <div className="text-center py-8">
            <GraduationCap size={40} className="text-slate-500 mx-auto mb-3" />
            <p className="text-slate-400 text-sm">No grades yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {latestGrades.map((grade) => {
              const percentage = Math.round(
                (grade.score / grade.maxScore) * 100,
              );
              let gradeColor =
                "from-emerald-500/30 to-emerald-600/20 text-emerald-400";
              if (percentage < 60)
                gradeColor = "from-red-500/30 to-red-600/20 text-red-400";
              else if (percentage < 75)
                gradeColor =
                  "from-yellow-500/30 to-yellow-600/20 text-yellow-400";

              return (
                <div
                  key={grade.id}
                  className={`bg-gradient-to-r ${gradeColor} backdrop-blur-sm rounded-xl p-4 border border-white/5`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-semibold text-sm">
                        {grade.assignment}
                      </p>
                      <p className="text-slate-400 text-[10px] mt-0.5">
                        {getGradeClass(grade.classId)} -{" "}
                        {formatDate(grade.date)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-bold text-lg">
                        {grade.score}/{grade.maxScore}
                      </p>
                      <p className="text-white/60 text-[10px]">{percentage}%</p>
                    </div>
                  </div>
                  <div className="mt-3 w-full bg-white/10 rounded-full h-1.5">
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

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10 text-center">
          <p className="text-slate-400 text-xs">Avg Grade</p>
          <p className="text-white font-bold text-xl mt-1">
            {grades.length > 0
              ? Math.round(
                  grades.reduce(
                    (sum, g) => sum + (g.score / g.maxScore) * 100,
                    0,
                  ) / grades.length,
                ) + "%"
              : "N/A"}
          </p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10 text-center">
          <p className="text-slate-400 text-xs">Classes</p>
          <p className="text-white font-bold text-xl mt-1">
            {mockClasses.filter((c) => c.students.includes(studentId)).length}
          </p>
        </div>
      </div>

      {/* Upcoming Deadlines */}
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
        <h3 className="text-white font-semibold text-lg mb-4 flex items-center gap-2">
          <Clock size={18} />
          Upcoming Deadlines
        </h3>
        <div className="space-y-2">
          {events
            .filter((e) => new Date(e.date) >= new Date())
            .sort((a, b) => new Date(a.date) - new Date(b.date))
            .slice(0, 3)
            .map((event) => {
              const config = getTypeConfig(event.type);
              const Icon = config.icon;
              return (
                <div
                  key={event.id}
                  className="flex items-center justify-between bg-white/5 rounded-xl p-3"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 ${config.badgeBg} rounded-lg flex items-center justify-center`}
                    >
                      <Icon size={18} className={config.badgeText} />
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">
                        {event.title}
                      </p>
                      <p className="text-slate-400 text-xs">
                        {getClassName(event.classId)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white/80 text-xs font-medium">
                      {formatDate(event.date)}
                    </p>
                    <p className="text-slate-500 text-[10px]">{event.time}</p>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}

function CalendarScreen() {
  const { mockEvents: events } = useAuth();
  const [selectedDate, setSelectedDate] = useState(null);

  const getClassName = (classId) => {
    const cls = mockClasses.find((c) => c.id === classId);
    return cls ? cls.name : "Unknown Class";
  };

  const eventsByDate = useMemo(() => {
    const grouped = {};
    events.forEach((e) => {
      if (!grouped[e.date]) grouped[e.date] = [];
      grouped[e.date].push(e);
    });
    return grouped;
  }, [events]);

  const allDates = Object.keys(eventsByDate).sort();

  return (
    <div className="px-4 pb-24 pt-4">
      <h2 className="text-2xl font-bold text-white mb-6">Calendar</h2>

      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 mb-6 border border-white/10">
        <div className="grid grid-cols-7 gap-1 text-center mb-2">
          {["M", "T", "W", "T", "F", "S", "S"].map((d) => (
            <p key={d} className="text-slate-500 text-[10px] font-medium py-1">
              {d}
            </p>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1 text-center">
          {(() => {
            const today = new Date();
            const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
            const startingDay = firstDay.getDay() || 7;
            const daysInMonth = new Date(
              today.getFullYear(),
              today.getMonth() + 1,
              0,
            ).getDate();
            const cells = [];

            for (let i = 1; i < startingDay; i++) {
              cells.push(
                <div key={`empty-${i}`} className="p-2 text-sm text-slate-700">
                  &nbsp;
                </div>,
              );
            }

            for (let d = 1; d <= daysInMonth; d++) {
              const dateStr = `${today.getFullYear()}-${String(
                today.getMonth() + 1,
              ).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
              const hasEvents = eventsByDate[dateStr]?.length > 0;
              const isToday =
                d === today.getDate() && today.getMonth() === today.getMonth();

              cells.push(
                <button
                  key={d}
                  onClick={() => setSelectedDate(hasEvents ? dateStr : null)}
                  className={`p-2 text-sm rounded-lg relative transition-all ${
                    isToday
                      ? "bg-blue-600/70 text-white font-bold border border-blue-500/50"
                      : hasEvents
                        ? "bg-white/10 text-white hover:bg-white/20"
                        : "text-slate-500 hover:bg-white/5"
                  }`}
                >
                  {d}
                  {hasEvents && (
                    <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-400 rounded-full" />
                  )}
                </button>,
              );
            }

            return cells;
          })()}
        </div>
      </div>

      <div className="space-y-3">
        {selectedDate ? (
          <div>
            <button
              onClick={() => setSelectedDate(null)}
              className="text-blue-400 text-sm flex items-center gap-1 mb-3"
            >
              Back to all dates
            </button>
            <h3 className="text-white font-semibold mb-3">
              {formatDate(selectedDate)}
            </h3>
            {eventsByDate[selectedDate]?.map((event) => {
              const config = getTypeConfig(event.type);
              const Icon = config.icon;
              return (
                <div
                  key={event.id}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/5 mb-2"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 ${config.badgeBg} rounded-lg flex items-center justify-center`}
                    >
                      <Icon size={16} className={config.badgeText} />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">
                        {event.title}
                      </p>
                      <p className="text-slate-400 text-xs">
                        {getClassName(event.classId)} - {event.time}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          allDates.map((dateStr) => (
            <div
              key={dateStr}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/5 mb-2 cursor-pointer"
              onClick={() => setSelectedDate(dateStr)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-white/60 text-sm font-medium w-16">
                    {formatDate(dateStr)}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {eventsByDate[dateStr].map((event) => {
                      const config = getTypeConfig(event.type);
                      const Icon = config.icon;
                      return (
                        <span
                          key={event.id}
                          className={`text-[10px] ${config.badgeBg} px-2 py-1 rounded flex items-center gap-1 text-slate-300`}
                        >
                          <Icon size={10} /> {event.title}
                        </span>
                      );
                    })}
                  </div>
                </div>
                <ChevronRight size={16} className="text-slate-500" />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function GradesScreen() {
  const { mockGrades: allGrades } = useAuth();
  const studentGrades = allGrades;

  const getGradeClass = (classId) => {
    const cls = mockClasses.find((c) => c.id === classId);
    return cls ? cls.code : "";
  };

  const avgGrade =
    studentGrades.length > 0
      ? Math.round(
          studentGrades.reduce(
            (sum, g) => sum + (g.score / g.maxScore) * 100,
            0,
          ) / studentGrades.length,
        )
      : 0;

  return (
    <div className="px-4 pb-24 pt-4">
      <h2 className="text-2xl font-bold text-white mb-6">Grades</h2>

      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 mb-6 border border-white/10">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-sm">Overall Average</p>
            <p className="text-white font-bold text-3xl mt-1">{avgGrade}%</p>
          </div>
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center">
            <GraduationCap size={32} className="text-blue-400" />
          </div>
        </div>
        <div className="mt-4 w-full bg-white/10 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-700 ${
              avgGrade >= 75
                ? "bg-emerald-400"
                : avgGrade >= 60
                  ? "bg-yellow-400"
                  : "bg-red-400"
            }`}
            style={{ width: `${Math.min(avgGrade, 100)}%` }}
          />
        </div>
      </div>

      <div className="space-y-3">
        {studentGrades.length === 0 ? (
          <div className="text-center py-12">
            <GraduationCap size={40} className="text-slate-500 mx-auto mb-3" />
            <p className="text-slate-400 text-sm">No grades recorded yet</p>
          </div>
        ) : (
          studentGrades
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .map((grade) => {
              const percentage = Math.round(
                (grade.score / grade.maxScore) * 100,
              );
              let barColor = "bg-emerald-400";
              let textColor = "text-emerald-400";
              if (percentage < 60) {
                barColor = "bg-red-400";
                textColor = "text-red-400";
              } else if (percentage < 75) {
                barColor = "bg-yellow-400";
                textColor = "text-yellow-400";
              }

              return (
                <div
                  key={grade.id}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/5"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-white font-semibold text-sm">
                        {grade.assignment}
                      </p>
                      <p className="text-slate-400 text-[10px]">
                        {getGradeClass(grade.classId)} -{" "}
                        {formatDate(grade.date)}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className={`text-lg font-bold ${textColor}`}>
                        {grade.score}/{grade.maxScore}
                      </span>
                      <p className="text-slate-500 text-[10px]">
                        {percentage}%
                      </p>
                    </div>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-1.5">
                    <div
                      className={`h-1.5 rounded-full ${barColor}`}
                      style={{
                        width: `${Math.min(percentage, 100)}%`,
                        transition: "width 0.8s ease",
                      }}
                    />
                  </div>
                </div>
              );
            })
        )}
      </div>
    </div>
  );
}

function ProfileScreen() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const stats = useMemo(() => {
    const studentGrades = mockGrades.filter((g) => g.studentId === user?.id);
    const enrolled = mockClasses.filter((c) => c.students.includes(user?.id));
    const avg =
      studentGrades.length > 0
        ? Math.round(
            studentGrades.reduce(
              (sum, g) => sum + (g.score / g.maxScore) * 100,
              0,
            ) / studentGrades.length,
          )
        : 0;
    return { grades: studentGrades.length, classes: enrolled.length, avg };
  }, [user]);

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

      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10 text-center">
          <BookOpen size={20} className="text-blue-400 mx-auto mb-1" />
          <p className="text-white font-bold text-lg">{stats.classes}</p>
          <p className="text-slate-500 text-[10px]">Classes</p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10 text-center">
          <GraduationCap size={20} className="text-emerald-400 mx-auto mb-1" />
          <p className="text-white font-bold text-lg">{stats.avg}%</p>
          <p className="text-slate-500 text-[10px]">Average</p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10 text-center">
          <Sparkles size={20} className="text-purple-400 mx-auto mb-1" />
          <p className="text-white font-bold text-lg">{stats.grades}</p>
          <p className="text-slate-500 text-[10px]">Grades</p>
        </div>
      </div>

      <h3 className="text-white font-semibold text-lg mb-3 flex items-center gap-2">
        <BookOpen size={16} /> Enrolled Classes
      </h3>
      <div className="space-y-2 mb-6">
        {mockClasses
          .filter((c) => c.students.includes(user?.id))
          .map((cls) => (
            <div
              key={cls.id}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/5 flex items-center justify-between"
            >
              <div>
                <p className="text-white font-semibold text-sm">{cls.name}</p>
                <p className="text-slate-500 text-xs">
                  {cls.code} - {cls.semester}
                </p>
              </div>
              <ChevronRight size={16} className="text-slate-500" />
            </div>
          ))}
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

export default function StudentDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");
  const isDesktop = useMediaQuery(1024);

  const studentEvents = mockEvents;
  const studentGrades = mockGrades.filter((g) => g.studentId === user?.id);

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <DashboardScreen
            events={studentEvents}
            grades={studentGrades}
            studentId={user?.id}
          />
        );
      case "calendar":
        return <CalendarScreen />;
      case "grades":
        return <GradesScreen />;
      case "profile":
        return <ProfileScreen />;
      default:
        return (
          <DashboardScreen
            events={studentEvents}
            grades={studentGrades}
            studentId={user?.id}
          />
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
