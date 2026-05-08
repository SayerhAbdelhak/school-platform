import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { useState, useMemo, useEffect } from "react";
import {
  LogOut,
  ShieldCheck,
  Layout,
  BookOpen,
  Calendar,
  Users,
  ChevronRight,
  Plus,
  Search,
  CheckCircle2,
  Clock,
  User,
  Settings,
  Bell,
  GraduationCap,
  ArrowLeft,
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

function StatCard({ label, value, icon: Icon, color }) {
  return (
    <div className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-3xl p-5 hover:border-white/10 transition-all group">
      <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        <Icon size={22} className="text-white" />
      </div>
      <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">{label}</p>
      <p className="text-2xl font-black text-white mt-1 tracking-tight">{value}</p>
    </div>
  );
}

// ========== SCREENS ==========

function DashboardScreen({ teacherClasses, onNavigate }) {
  const todayClasses = teacherClasses.slice(0, 2);
  const pendingGrades = 12; // Mock

  return (
    <div className="px-6 py-8 animate-fade-in">
      <div className="mb-10">
        <h2 className="text-4xl font-black text-white tracking-tight">Daily <span className="text-blue-500">Pulse</span></h2>
        <p className="text-slate-400 font-medium mt-1 uppercase text-xs tracking-[0.2em]">Academic Overview & Operations</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard label="Live Classes" value={teacherClasses.length} icon={BookOpen} color="bg-blue-600 shadow-lg shadow-blue-600/20" />
        <StatCard label="Active Students" value="142" icon={Users} color="bg-indigo-600 shadow-lg shadow-indigo-600/20" />
        <StatCard label="Ungraded Tasks" value={pendingGrades} icon={CheckCircle2} color="bg-amber-600 shadow-lg shadow-amber-600/20" />
        <StatCard label="Next Session" value="14:00" icon={Clock} color="bg-emerald-600 shadow-lg shadow-emerald-600/20" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Today's Schedule */}
        <div className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-white flex items-center gap-3">
              <Calendar size={20} className="text-blue-500" />
              Today's Sessions
            </h3>
            <button onClick={() => onNavigate('calendar')} className="text-xs font-bold text-blue-500 uppercase tracking-widest hover:text-blue-400">Full Schedule</button>
          </div>
          <div className="space-y-4">
            {todayClasses.map((cls, idx) => (
              <div key={idx} className="flex items-center gap-5 p-5 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-all group cursor-pointer">
                <div className="w-14 h-14 bg-slate-950 rounded-2xl flex flex-col items-center justify-center border border-white/5 text-center">
                  <span className="text-[10px] text-slate-500 font-black uppercase">Start</span>
                  <span className="text-sm text-white font-bold leading-none mt-0.5">{cls.time.split(' ')[0]}</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-bold group-hover:text-blue-400 transition-colors">{cls.name}</h4>
                  <p className="text-slate-500 text-xs font-medium uppercase tracking-wider mt-0.5">{cls.code} • Room 302</p>
                </div>
                <ChevronRight size={18} className="text-slate-700 group-hover:text-white transition-colors" />
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] p-8">
          <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
            <Layout size={20} className="text-indigo-500" />
            Quick Access
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <button onClick={() => onNavigate('classes')} className="flex flex-col items-center justify-center gap-4 p-8 bg-blue-600/10 hover:bg-blue-600/20 border border-blue-500/20 rounded-[2rem] transition-all group">
              <Plus size={32} className="text-blue-400 group-hover:scale-110 transition-transform" />
              <span className="text-white text-xs font-bold uppercase tracking-widest">Post Grade</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-4 p-8 bg-indigo-600/10 hover:bg-indigo-600/20 border border-indigo-500/20 rounded-[2rem] transition-all group">
              <Bell size={32} className="text-indigo-400 group-hover:scale-110 transition-transform" />
              <span className="text-white text-xs font-bold uppercase tracking-widest">Announce</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ClassesScreen({ teacherClasses }) {
  const [selectedClass, setSelectedClass] = useState(null);

  if (selectedClass) {
    const classGrades = mockGrades.filter(g => g.classId === selectedClass.id);
    
    return (
      <div className="px-6 py-8 animate-fade-in">
        <button onClick={() => setSelectedClass(null)} className="flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors group">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-bold uppercase tracking-widest">Back to Classes</span>
        </button>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-4xl font-black text-white tracking-tight">{selectedClass.name}</h2>
            <p className="text-slate-500 font-medium mt-1 uppercase text-xs tracking-[0.2em]">{selectedClass.code} • Grade Management</p>
          </div>
          <button className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-2xl transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2 text-sm">
            <Plus size={18} />
            Bulk Grade Entry
          </button>
        </div>

        <div className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5">
                <th className="px-8 py-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Assignment</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Weight</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Average</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {classGrades.map((grade, idx) => (
                <tr key={idx} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-8 py-6">
                    <p className="text-white font-bold">{grade.assignment}</p>
                    <p className="text-slate-500 text-[10px] font-bold mt-1 uppercase tracking-tighter">{formatDate(grade.date)}</p>
                  </td>
                  <td className="px-8 py-6">
                    <span className="bg-white/5 px-3 py-1.5 rounded-lg text-slate-300 text-[10px] font-bold border border-white/5">{grade.weight}%</span>
                  </td>
                  <td className="px-8 py-6">
                    <p className="text-white font-bold">{grade.score}/{grade.maxScore}</p>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="text-blue-500 hover:text-blue-400 font-bold text-xs uppercase tracking-widest">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="px-6 py-8 animate-fade-in">
      <div className="mb-10">
        <h2 className="text-4xl font-black text-white tracking-tight">Assigned <span className="text-blue-500">Modules</span></h2>
        <p className="text-slate-400 font-medium mt-1 uppercase text-xs tracking-[0.2em]">Curriculum & Student Tracking</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teacherClasses.map((cls) => (
          <div key={cls.id} onClick={() => setSelectedClass(cls)} className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-[2rem] p-6 hover:border-blue-500/50 hover:bg-slate-900/60 transition-all cursor-pointer group">
            <div className="flex justify-between items-start mb-6">
              <div className="w-14 h-14 bg-blue-600/10 rounded-2xl flex items-center justify-center border border-blue-500/20 group-hover:bg-blue-600 transition-colors">
                <BookOpen size={24} className="text-blue-400 group-hover:text-white transition-colors" />
              </div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest group-hover:text-blue-400">{cls.semester}</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{cls.name}</h3>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-6">{cls.code}</p>
            <div className="flex items-center justify-between pt-6 border-t border-white/5">
              <div className="flex -space-x-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-8 h-8 bg-slate-800 border-2 border-slate-900 rounded-full flex items-center justify-center text-[10px] font-bold text-white uppercase">S</div>
                ))}
                <div className="w-8 h-8 bg-blue-600/20 border-2 border-slate-900 rounded-full flex items-center justify-center text-[10px] font-bold text-blue-400">+{cls.students.length - 3}</div>
              </div>
              <button className="flex items-center gap-1.5 text-xs font-bold text-white/50 group-hover:text-white transition-colors uppercase tracking-widest">
                Class Ledger
                <ChevronRight size={14} />
              </button>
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
        <h2 className="text-4xl font-black text-white tracking-tight">Teacher <span className="text-blue-500">Identity</span></h2>
        <p className="text-slate-400 font-medium mt-1 uppercase text-xs tracking-[0.2em]">Profile & Authentication Control</p>
      </div>

      <div className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] p-10 mb-8 flex flex-col items-center text-center">
        <div className="relative group">
          <div className="w-32 h-32 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl transform group-hover:rotate-6 transition-transform">
            <span className="text-white font-black text-4xl">{getInitials(user?.name || "")}</span>
          </div>
          <div className="absolute -bottom-2 -right-2 bg-emerald-500 w-8 h-8 rounded-full border-4 border-slate-950 flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
          </div>
        </div>
        <h3 className="text-3xl font-black text-white mt-8">{user?.name}</h3>
        <p className="text-blue-500 font-black uppercase text-xs tracking-[0.3em] mt-2">Faculty Member • {user?.id}</p>
        <div className="flex items-center gap-3 mt-6">
          <span className="bg-white/5 border border-white/5 px-4 py-2 rounded-xl text-slate-400 text-[10px] font-bold uppercase">{user?.email}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <button className="flex items-center justify-between p-6 bg-white/5 hover:bg-white/10 border border-white/5 rounded-3xl transition-all group">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-slate-950 rounded-2xl flex items-center justify-center border border-white/5">
              <ShieldCheck size={20} className="text-blue-500" />
            </div>
            <div className="text-left">
              <p className="text-white font-bold">Two-Factor Auth</p>
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-tighter">Secure Account Access</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-slate-700 group-hover:text-white" />
        </button>
        <button className="flex items-center justify-between p-6 bg-white/5 hover:bg-white/10 border border-white/5 rounded-3xl transition-all group">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-slate-950 rounded-2xl flex items-center justify-center border border-white/5">
              <Settings size={20} className="text-indigo-500" />
            </div>
            <div className="text-left">
              <p className="text-white font-bold">Preferences</p>
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-tighter">System & UI Tuning</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-slate-700 group-hover:text-white" />
        </button>
      </div>

      <button
        onClick={() => { logout(); navigate("/login"); }}
        className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-500 font-black py-6 rounded-[2rem] border border-red-500/20 transition-all flex items-center justify-center gap-3 uppercase text-xs tracking-[0.2em]"
      >
        <LogOut size={20} />
        Terminate Session
      </button>
    </div>
  );
}

// ========== MAIN DASHBOARD ==========

export default function TeacherDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");
  const isDesktop = useMediaQuery(1024);

  const teacherClasses = useMemo(
    () => mockClasses.filter((c) => c.teacherId === user?.id),
    [user?.id]
  );

  const navItems = [
    { id: "dashboard", label: "Hub", icon: Layout },
    { id: "classes", label: "Ledger", icon: BookOpen },
    { id: "calendar", label: "Events", icon: Calendar },
    { id: "account", label: "Vault", icon: User },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard": return <DashboardScreen teacherClasses={teacherClasses} onNavigate={setActiveTab} />;
      case "classes": return <ClassesScreen teacherClasses={teacherClasses} />;
      case "account": return <AccountScreen />;
      default: return <div className="p-10 text-slate-500 font-bold uppercase tracking-[0.2em]">Deployment in Progress...</div>;
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] flex">
      {/* Desktop Sidebar */}
      {isDesktop && (
        <aside className="w-80 border-r border-white/5 bg-slate-950/50 backdrop-blur-3xl flex flex-col p-8 fixed h-full z-50">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
              <ShieldCheck size={20} className="text-white" />
            </div>
            <span className="text-2xl font-black text-white tracking-tighter italic">EDU<span className="text-blue-500">FLOW</span></span>
          </div>

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 ${
                  activeTab === item.id
                    ? "bg-blue-600 text-white shadow-xl shadow-blue-600/20 font-bold"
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
                <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest">FACULTY</p>
              </div>
            </div>
            <button onClick={() => { logout(); }} className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-red-500/10 hover:text-red-500 py-4 rounded-2xl text-slate-500 text-xs font-black uppercase tracking-[0.2em] border border-white/5 transition-all">
              <LogOut size={16} />
              Sign Out
            </button>
          </div>
        </aside>
      )}

      {/* Main Content */}
      <main className={`flex-1 ${isDesktop ? "ml-80" : "pb-24"}`}>
        {!isDesktop && (
          <header className="h-20 bg-slate-950/50 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-6 sticky top-0 z-40">
            <span className="text-xl font-black text-white italic">EDU<span className="text-blue-500">FLOW</span></span>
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
                activeTab === item.id ? "text-blue-500" : "text-slate-600"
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
