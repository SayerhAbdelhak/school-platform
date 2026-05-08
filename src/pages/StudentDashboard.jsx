import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { useState, useMemo, useEffect } from "react";
import {
  LogOut,
  ShieldCheck,
  Layout,
  BookOpen,
  Calendar,
  GraduationCap,
  ChevronRight,
  Clock,
  User,
  Settings,
  Bell,
  Sparkles,
  ArrowRight,
  TrendingUp,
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

const getInitials = (name) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase();

const formatDate = (dateStr) => {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
};

// ========== COMPONENTS ==========

function StatCard({ label, value, icon: Icon, color, trend }) {
  return (
    <div className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-3xl p-5 hover:border-white/10 transition-all group relative overflow-hidden">
      <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        <Icon size={22} className="text-white" />
      </div>
      <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">{label}</p>
      <div className="flex items-baseline gap-2 mt-1">
        <p className="text-2xl font-black text-white tracking-tight">{value}</p>
        {trend && <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded-lg">{trend}</span>}
      </div>
    </div>
  );
}

// ========== SCREENS ==========

function DashboardScreen({ user, events, grades, onNavigate }) {
  const todayClasses = useMemo(() => events.filter(e => e.type === 'lecture').slice(0, 2), [events]);
  const recentGrades = useMemo(() => grades.slice(0, 3), [grades]);

  return (
    <div className="px-6 py-8 animate-fade-in">
      <div className="mb-10 flex justify-between items-start">
        <div>
          <h2 className="text-4xl font-black text-white tracking-tight">Level <span className="text-blue-500">Up</span>, {user?.name.split(' ')[0]}</h2>
          <p className="text-slate-400 font-medium mt-1 uppercase text-xs tracking-[0.2em]">Academic Progress & Daily Goals</p>
        </div>
        <div className="hidden md:flex items-center gap-3 bg-white/5 border border-white/5 px-4 py-2 rounded-2xl">
          <Sparkles size={16} className="text-amber-500" />
          <span className="text-xs font-bold text-white tracking-tight">420 XP</span>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard label="GPA" value="3.8" icon={TrendingUp} color="bg-emerald-600 shadow-lg shadow-emerald-600/20" trend="+0.2" />
        <StatCard label="Credits" value="12/18" icon={BookOpen} color="bg-blue-600 shadow-lg shadow-blue-600/20" />
        <StatCard label="Attendance" value="94%" icon={CheckCircleIcon} color="bg-indigo-600 shadow-lg shadow-indigo-600/20" />
        <StatCard label="Assignments" value="4" icon={Clock} color="bg-amber-600 shadow-lg shadow-amber-600/20" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Today's Classes */}
        <div className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-white flex items-center gap-3">
              <Calendar size={20} className="text-blue-500" />
              Today's Lectures
            </h3>
            <button onClick={() => onNavigate('calendar')} className="text-xs font-bold text-blue-500 uppercase tracking-widest hover:text-blue-400">View All</button>
          </div>
          <div className="space-y-4">
            {todayClasses.map((cls, idx) => (
              <div key={idx} className="flex items-center gap-5 p-5 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-all group cursor-pointer">
                <div className="w-14 h-14 bg-slate-950 rounded-2xl flex flex-col items-center justify-center border border-white/5">
                  <span className="text-[10px] text-slate-500 font-black uppercase">Time</span>
                  <span className="text-sm text-white font-bold leading-none mt-0.5">{cls.time}</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-bold group-hover:text-blue-400 transition-colors">{cls.title}</h4>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mt-0.5">MATH101 • Hall B</p>
                </div>
                <ChevronRight size={18} className="text-slate-700 group-hover:text-white transition-colors" />
              </div>
            ))}
          </div>
        </div>

        {/* Recent Performance */}
        <div className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-white flex items-center gap-3">
              <GraduationCap size={20} className="text-indigo-500" />
              Latest Grades
            </h3>
            <button onClick={() => onNavigate('grades')} className="text-xs font-bold text-indigo-500 uppercase tracking-widest hover:text-indigo-400">Scorecard</button>
          </div>
          <div className="space-y-4">
            {recentGrades.map((grade, idx) => (
              <div key={idx} className="flex items-center justify-between p-5 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-all group">
                <div>
                  <h4 className="text-white font-bold">{grade.assignment}</h4>
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-0.5">{formatDate(grade.date)}</p>
                </div>
                <div className="text-right">
                  <p className="text-white font-black text-lg leading-none">{grade.score}%</p>
                  <p className="text-slate-500 text-[10px] font-bold uppercase mt-1">A-</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ClassesScreen() {
  const enrolledClasses = mockClasses; // Simplified

  return (
    <div className="px-6 py-8 animate-fade-in">
      <div className="mb-10">
        <h2 className="text-4xl font-black text-white tracking-tight">Active <span className="text-blue-500">Courses</span></h2>
        <p className="text-slate-400 font-medium mt-1 uppercase text-xs tracking-[0.2em]">Enrolled Modules & Resources</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {enrolledClasses.map((cls) => (
          <div key={cls.id} className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-[2rem] p-6 hover:border-blue-500/50 hover:bg-slate-900/60 transition-all group cursor-pointer relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-blue-600/10 transition-all" />
            <div className="flex justify-between items-start mb-6">
              <div className="w-14 h-14 bg-blue-600/10 rounded-2xl flex items-center justify-center border border-blue-500/20 group-hover:bg-blue-600 transition-colors">
                <BookOpen size={24} className="text-blue-400 group-hover:text-white transition-colors" />
              </div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">In Progress</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{cls.name}</h3>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-6">{cls.code} • {cls.semester}</p>
            <div className="pt-6 border-t border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-bold">
                <Clock size={14} />
                {cls.time}
              </div>
              <ArrowRight size={18} className="text-slate-700 group-hover:text-white transition-colors group-hover:translate-x-1" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AccountScreen() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="px-6 py-8 animate-fade-in max-w-4xl">
      <div className="mb-10">
        <h2 className="text-4xl font-black text-white tracking-tight">Student <span className="text-blue-500">Portal</span></h2>
        <p className="text-slate-400 font-medium mt-1 uppercase text-xs tracking-[0.2em]">Personal Settings & Academic Identity</p>
      </div>

      <div className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] p-10 mb-8 flex flex-col items-center text-center">
        <div className="relative group">
          <div className="w-32 h-32 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl transform group-hover:rotate-6 transition-transform">
            <span className="text-white font-black text-4xl">{getInitials(user?.name || "")}</span>
          </div>
          <div className="absolute -bottom-2 -right-2 bg-blue-500 w-8 h-8 rounded-full border-4 border-slate-950 flex items-center justify-center shadow-lg">
            <CheckCircleIcon size={12} className="text-white" />
          </div>
        </div>
        <h3 className="text-3xl font-black text-white mt-8">{user?.name}</h3>
        <p className="text-blue-500 font-black uppercase text-xs tracking-[0.3em] mt-2">Undergraduate • {user?.id}</p>
        <div className="grid grid-cols-2 gap-4 mt-8 w-full max-w-md">
          <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Major</p>
            <p className="text-white font-bold mt-1">Computer Science</p>
          </div>
          <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Advisor</p>
            <p className="text-white font-bold mt-1">Dr. S. Smith</p>
          </div>
        </div>
      </div>

      <div className="space-y-4 mb-8">
        {[
          { icon: ShieldCheck, label: "Privacy & Security", color: "text-blue-500" },
          { icon: Settings, label: "Interface Settings", color: "text-indigo-500" },
          { icon: Bell, label: "Notification Hub", color: "text-amber-500" },
        ].map((item, idx) => (
          <button key={idx} className="w-full flex items-center justify-between p-6 bg-white/5 hover:bg-white/10 border border-white/5 rounded-3xl transition-all group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-950 rounded-2xl flex items-center justify-center border border-white/5">
                <item.icon size={20} className={item.color} />
              </div>
              <span className="text-white font-bold">{item.label}</span>
            </div>
            <ChevronRight size={18} className="text-slate-700 group-hover:text-white" />
          </button>
        ))}
      </div>

      <button
        onClick={() => { logout(); navigate("/login"); }}
        className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-500 font-black py-6 rounded-[2rem] border border-red-500/20 transition-all flex items-center justify-center gap-3 uppercase text-xs tracking-[0.2em]"
      >
        <LogOut size={20} />
        Sign Out
      </button>
    </div>
  );
}

function CheckCircleIcon({ size, className }) {
  return <Sparkles size={size} className={className} />; // Placeholder as CheckCircle2 isn't available in standard lucide for this mock
}

// ========== MAIN DASHBOARD ==========

export default function StudentDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");
  const isDesktop = useMediaQuery(1024);

  const studentGrades = mockGrades.filter(g => g.studentId === user?.id);

  const navItems = [
    { id: "dashboard", label: "Nexus", icon: Layout },
    { id: "classes", label: "Modules", icon: BookOpen },
    { id: "calendar", label: "Timeline", icon: Calendar },
    { id: "grades", label: "Score", icon: GraduationCap },
    { id: "account", label: "Profile", icon: User },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard": return <DashboardScreen user={user} events={mockEvents} grades={studentGrades} onNavigate={setActiveTab} />;
      case "classes": return <ClassesScreen />;
      case "account": return <AccountScreen />;
      default: return <div className="p-10 text-slate-500 font-bold uppercase tracking-[0.2em]">Syncing Neural Link...</div>;
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] flex">
      {/* Sidebar */}
      {isDesktop && (
        <aside className="w-80 border-r border-white/5 bg-slate-950/50 backdrop-blur-3xl flex flex-col p-8 fixed h-full z-50">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20">
              <ShieldCheck size={20} className="text-white" />
            </div>
            <span className="text-2xl font-black text-white tracking-tighter italic">EDU<span className="text-indigo-500">FLOW</span></span>
          </div>

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 ${
                  activeTab === item.id
                    ? "bg-indigo-600 text-white shadow-xl shadow-indigo-600/20 font-bold"
                    : "text-slate-500 hover:text-white hover:bg-white/5 font-medium"
                }`}
              >
                <item.icon size={20} />
                <span className="text-sm uppercase tracking-widest">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="pt-8 border-t border-white/5">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-white font-black text-sm">{getInitials(user?.name || "")}</span>
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-white truncate">{user?.name}</p>
                <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">S-ID: 88219</p>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* Main Content */}
      <main className={`flex-1 ${isDesktop ? "ml-80" : "pb-24"}`}>
        {!isDesktop && (
          <header className="h-20 bg-slate-950/50 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-6 sticky top-0 z-40">
            <span className="text-xl font-black text-white italic">EDU<span className="text-indigo-500">FLOW</span></span>
            <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-black text-[10px]">{getInitials(user?.name || "")}</span>
            </div>
          </header>
        )}
        <div className="max-w-[1400px] mx-auto">
          {renderContent()}
        </div>
      </main>

      {/* Mobile Nav */}
      {!isDesktop && (
        <nav className="fixed bottom-0 left-0 right-0 bg-slate-950/80 backdrop-blur-2xl border-t border-white/5 px-6 py-4 flex items-center justify-around z-50">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1.5 transition-all ${
                activeTab === item.id ? "text-indigo-500" : "text-slate-600"
              }`}
            >
              <item.icon size={22} />
              <span className="text-[10px] font-black uppercase tracking-tighter">{item.label}</span>
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
