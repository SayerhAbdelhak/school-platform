import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { useState, useMemo, useEffect } from "react";
import {
  LogOut,
  BookOpen,
  Home,
  Calendar,
  Users,
  GraduationCap,
  User,
  Settings,
  Plus,
  Search,
  ChevronRight,
  MoreVertical,
  ShieldCheck,
  TrendingUp,
  Clock,
  Layout,
  Briefcase,
} from "lucide-react";
import { mockClasses, mockEvents, mockUsers, mockStudents } from "../utils/mockData";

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

// ========== DESKTOP SIDEBAR ==========

function DesktopSidebar({ activeTab, onTabChange, user, onLogout }) {
  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: Layout },
    { id: "classes", label: "Classes", icon: BookOpen },
    { id: "teachers", label: "Teachers", icon: Briefcase },
    { id: "calendar", label: "Calendar", icon: Calendar },
    { id: "account", label: "Account", icon: User },
  ];

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-slate-900/98 backdrop-blur-lg border-r border-white/5 z-40 flex flex-col">
      <div className="p-6 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="bg-white/10 p-2 rounded-lg">
            <ShieldCheck size={22} className="text-white" />
          </div>
          <span className="text-lg font-bold text-white">Admin Panel</span>
        </div>
      </div>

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

      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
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
    { id: "dashboard", label: "Dash", icon: Layout },
    { id: "classes", label: "Classes", icon: BookOpen },
    { id: "teachers", label: "Teachers", icon: Briefcase },
    { id: "account", label: "Account", icon: User },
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
    </nav>
  );
}

// ========== SCREENS ==========

function DashboardScreen() {
  const stats = [
    { label: "Total Students", value: mockStudents.length, icon: Users, color: "text-blue-400", bg: "bg-blue-400/10" },
    { label: "Total Teachers", value: mockUsers.filter(u => u.role === 'teacher').length, icon: Briefcase, color: "text-emerald-400", bg: "bg-emerald-400/10" },
    { label: "Total Classes", value: mockClasses.length, icon: BookOpen, color: "text-purple-400", bg: "bg-purple-400/10" },
    { label: "System Health", value: "98%", icon: ShieldCheck, color: "text-amber-400", bg: "bg-amber-400/10" },
  ];

  return (
    <div className="px-4 pb-24 pt-4">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">System Overview</h2>
        <p className="text-slate-300 text-sm mt-1">
          Monitor and manage the entire school platform.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-white/20 transition-all">
            <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mb-3`}>
              <stat.icon size={20} className={stat.color} />
            </div>
            <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">{stat.label}</p>
            <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-5 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-white font-semibold text-lg flex items-center gap-2">
            <TrendingUp size={18} />
            Quick Actions
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex flex-col items-center justify-center gap-3 p-6 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/20 rounded-2xl transition-all">
            <Plus size={24} className="text-blue-400" />
            <span className="text-white font-medium">New Class</span>
          </button>
          <button className="flex flex-col items-center justify-center gap-3 p-6 bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/20 rounded-2xl transition-all">
            <Users size={24} className="text-emerald-400" />
            <span className="text-white font-medium">Register Student</span>
          </button>
          <button className="flex flex-col items-center justify-center gap-3 p-6 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/20 rounded-2xl transition-all">
            <Calendar size={24} className="text-purple-400" />
            <span className="text-white font-medium">Add Event</span>
          </button>
        </div>
      </div>

      {/* Server Status */}
      <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-5">
        <h3 className="text-white font-semibold text-lg mb-4 flex items-center gap-2">
          <ShieldCheck size={18} />
          System Status
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-sm">Database</span>
            <span className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold bg-emerald-400/10 px-2.5 py-1 rounded-full border border-emerald-400/20">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              ONLINE
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-sm">Auth Service</span>
            <span className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold bg-emerald-400/10 px-2.5 py-1 rounded-full border border-emerald-400/20">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              STABLE
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-sm">File Storage</span>
            <span className="flex items-center gap-1.5 text-blue-400 text-xs font-bold bg-blue-400/10 px-2.5 py-1 rounded-full border border-blue-400/20">
              <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
              92% CAPACITY
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ClassesScreen() {
  return (
    <div className="px-4 pb-24 pt-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Manage Classes</h2>
        <button className="p-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all shadow-lg shadow-blue-600/20">
          <Plus size={20} />
        </button>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
        <input
          type="text"
          placeholder="Search classes, codes, teachers..."
          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-all"
        />
      </div>

      <div className="space-y-3">
        {mockClasses.map((cls) => (
          <div key={cls.id} className="bg-white/10 backdrop-blur-sm border border-white/5 rounded-2xl p-4 hover:border-white/20 transition-all">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-white font-bold">{cls.name}</h3>
                <p className="text-slate-500 text-xs mt-0.5">{cls.code} • {cls.semester}</p>
              </div>
              <button className="text-slate-500 hover:text-white p-1">
                <MoreVertical size={18} />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-slate-800 rounded-full flex items-center justify-center text-[10px] text-white">
                  {cls.teacherId.charAt(0).toUpperCase()}
                </div>
                <span className="text-slate-400 text-xs">Instructor ID: {cls.teacherId}</span>
              </div>
              <div className="flex items-center gap-1 text-blue-400 text-xs font-medium">
                <Users size={12} />
                {cls.students.length} Students
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TeachersScreen() {
  const teachers = mockUsers.filter(u => u.role === 'teacher');

  return (
    <div className="px-4 pb-24 pt-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Teacher Registry</h2>
        <button className="p-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl transition-all shadow-lg shadow-emerald-600/20">
          <Plus size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {teachers.map((teacher) => (
          <div key={teacher.id} className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-5 hover:border-white/20 transition-all">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">{teacher.name.charAt(0)}</span>
              </div>
              <div>
                <h3 className="text-white font-bold">{teacher.name}</h3>
                <p className="text-slate-500 text-xs">{teacher.email}</p>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-white/5 pt-4">
              <div className="flex flex-col">
                <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Assigned Classes</span>
                <span className="text-white font-bold text-lg">{teacher.teachingClasses?.length || 0}</span>
              </div>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-medium rounded-lg transition-all border border-white/10">
                Manage Roles
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CalendarScreen() {
  return (
    <div className="px-4 pb-24 pt-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Event Manager</h2>
        <button className="p-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl transition-all shadow-lg shadow-purple-600/20">
          <Plus size={20} />
        </button>
      </div>

      <div className="space-y-4">
        {mockEvents.map((event) => (
          <div key={event.id} className="bg-white/10 backdrop-blur-sm border border-white/5 rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/5 rounded-xl flex flex-col items-center justify-center border border-white/10 text-center">
                <span className="text-[10px] text-slate-500 font-bold uppercase">{event.date.split('-')[1]}</span>
                <span className="text-lg text-white font-bold leading-none">{event.date.split('-')[2]}</span>
              </div>
              <div>
                <h3 className="text-white font-bold text-sm">{event.title}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                    event.type === 'exam' ? 'bg-red-500/20 text-red-400' :
                    event.type === 'lecture' ? 'bg-blue-500/20 text-blue-400' :
                    'bg-slate-500/20 text-slate-400'
                  }`}>
                    {event.type}
                  </span>
                  <span className="text-slate-500 text-xs">• {event.time}</span>
                </div>
              </div>
            </div>
            <button className="text-slate-500 hover:text-white p-2">
              <MoreVertical size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function AccountScreen() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleAdminLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="px-4 pb-24 pt-4">
      <h2 className="text-2xl font-bold text-white mb-6">Admin Settings</h2>

      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 mb-6 text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-white/10 shadow-xl">
          <span className="text-white font-bold text-2xl">
            {getInitials(user?.name || "AD")}
          </span>
        </div>
        <h3 className="text-white font-bold text-xl">{user?.name}</h3>
        <p className="text-amber-400 text-sm font-bold uppercase tracking-widest mt-1">System Administrator</p>
        <p className="text-slate-500 text-xs mt-1">{user?.email}</p>
      </div>

      <div className="space-y-3 mb-8">
        {[
          { icon: ShieldCheck, label: "Security & Permissions", color: "text-blue-400" },
          { icon: Settings, label: "Platform Configuration", color: "text-slate-400" },
          { icon: Clock, label: "System Logs", color: "text-emerald-400" },
        ].map((item, idx) => (
          <button key={idx} className="w-full bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl p-4 flex items-center justify-between transition-all">
            <div className="flex items-center gap-3">
              <item.icon size={20} className={item.color} />
              <span className="text-white font-medium">{item.label}</span>
            </div>
            <ChevronRight size={18} className="text-slate-600" />
          </button>
        ))}
      </div>

      <button
        onClick={handleAdminLogout}
        className="w-full bg-red-500/20 backdrop-blur-sm text-red-400 font-semibold py-4 rounded-2xl border border-red-500/30 transition-all hover:bg-red-500/30 flex items-center justify-center gap-2"
      >
        <LogOut size={18} /> Sign Out
      </button>
    </div>
  );
}

// ========== MAIN EXPORT ==========

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");
  const isDesktop = useMediaQuery(1024);

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard": return <DashboardScreen />;
      case "classes": return <ClassesScreen />;
      case "teachers": return <TeachersScreen />;
      case "calendar": return <CalendarScreen />;
      case "account": return <AccountScreen />;
      default: return <DashboardScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 relative text-slate-200">
      {/* Top Status Bar */}
      <div className="h-14 bg-slate-900/50 backdrop-blur-sm flex items-center justify-between px-6 border-b border-white/5 relative z-40">
        <div className="flex items-center gap-3">
          <div className="bg-white/10 p-1.5 rounded-lg">
            <ShieldCheck size={20} className="text-white" />
          </div>
          <h1 className="text-lg font-bold text-white tracking-tight">Admin<span className="text-blue-500">Core</span></h1>
        </div>
        {!isDesktop && (
          <div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-[10px]">
              {user?.name?.charAt(0) || 'A'}
            </span>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className={`pt-2 ${isDesktop ? "ml-64 min-h-[calc(100vh-3.5rem)]" : "pb-20"}`}>
        {renderContent()}
      </div>

      {/* Sidebars/Tabs */}
      {isDesktop ? (
        <DesktopSidebar activeTab={activeTab} onTabChange={setActiveTab} user={user} onLogout={logout} />
      ) : (
        <MobileTabBar activeTab={activeTab} onTabChange={setActiveTab} />
      )}
    </div>
  );
}
