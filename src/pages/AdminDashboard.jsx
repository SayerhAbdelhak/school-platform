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
  MoreVertical,
  Briefcase,
  TrendingUp,
  Cpu,
  Database,
  Activity,
  ArrowUpRight,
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

function DashboardScreen({ onNavigate }) {
  const systemMetrics = [
    { label: "CPU Load", value: "24%", icon: Cpu, color: "bg-blue-600 shadow-lg shadow-blue-600/20" },
    { label: "DB Latency", value: "12ms", icon: Database, color: "bg-indigo-600 shadow-lg shadow-indigo-600/20" },
    { label: "Active Sessions", value: "842", icon: Activity, color: "bg-emerald-600 shadow-lg shadow-emerald-600/20" },
    { label: "Storage", value: "68%", icon: Database, color: "bg-amber-600 shadow-lg shadow-amber-600/20" },
  ];

  const recentLogs = [
    { event: "New Teacher Registration", user: "Admin", time: "2m ago", status: "success" },
    { event: "Class Schedule Updated", user: "Dr. Smith", time: "15m ago", status: "success" },
    { event: "System Backup", user: "Automated", time: "1h ago", status: "success" },
    { event: "Failed Login Attempt", user: "Unknown", time: "2h ago", status: "warning" },
  ];

  return (
    <div className="px-6 py-8 animate-fade-in">
      <div className="mb-10">
        <h2 className="text-4xl font-black text-white tracking-tight">System <span className="text-amber-500">Control</span></h2>
        <p className="text-slate-400 font-medium mt-1 uppercase text-xs tracking-[0.2em]">Infrastructure & Administrative Oversight</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {systemMetrics.map((metric, idx) => (
          <StatCard key={idx} {...metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* System Logs */}
        <div className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-white flex items-center gap-3">
              <Clock size={20} className="text-amber-500" />
              Real-time Logs
            </h3>
            <button className="text-xs font-bold text-amber-500 uppercase tracking-widest hover:text-amber-400">Export All</button>
          </div>
          <div className="space-y-4">
            {recentLogs.map((log, idx) => (
              <div key={idx} className="flex items-center gap-5 p-5 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-all group cursor-pointer">
                <div className={`w-3 h-3 rounded-full ${log.status === 'success' ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`} />
                <div className="flex-1">
                  <h4 className="text-white font-bold group-hover:text-amber-400 transition-colors">{log.event}</h4>
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-0.5">{log.user} • {log.time}</p>
                </div>
                <ArrowUpRight size={18} className="text-slate-700 group-hover:text-white transition-colors" />
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] p-8 text-center flex flex-col justify-center">
          <h3 className="text-xl font-bold text-white mb-8">Rapid Deployments</h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="flex flex-col items-center justify-center gap-4 p-8 bg-amber-600/10 hover:bg-amber-600/20 border border-amber-500/20 rounded-[2rem] transition-all group">
              <Plus size={32} className="text-amber-400 group-hover:scale-110 transition-transform" />
              <span className="text-white text-xs font-bold uppercase tracking-widest">New Entry</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-4 p-8 bg-blue-600/10 hover:bg-blue-600/20 border border-blue-500/20 rounded-[2rem] transition-all group">
              <Settings size={32} className="text-blue-400 group-hover:scale-110 transition-transform" />
              <span className="text-white text-xs font-bold uppercase tracking-widest">SysConfig</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ClassesScreen() {
  return (
    <div className="px-6 py-8 animate-fade-in">
      <div className="mb-10 flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black text-white tracking-tight">Core <span className="text-amber-500">Modules</span></h2>
          <p className="text-slate-400 font-medium mt-1 uppercase text-xs tracking-[0.2em]">Curriculum & Class Structural Control</p>
        </div>
        <button className="bg-amber-600 hover:bg-amber-500 text-white font-bold py-3 px-8 rounded-2xl transition-all shadow-lg shadow-amber-600/20 flex items-center gap-2 text-sm">
          <Plus size={18} />
          Build Class
        </button>
      </div>

      <div className="relative mb-10 group">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-amber-500 transition-colors" size={20} />
        <input
          type="text"
          placeholder="Scan catalog by name, code or instructor..."
          className="w-full bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-[2rem] py-5 pl-16 pr-6 text-white placeholder-slate-600 focus:outline-none focus:border-amber-500/50 transition-all"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockClasses.map((cls) => (
          <div key={cls.id} className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] p-8 hover:border-amber-500/30 transition-all group">
            <div className="flex justify-between items-start mb-8">
              <div className="w-16 h-16 bg-amber-600/10 rounded-2xl flex items-center justify-center border border-amber-500/20">
                <BookOpen size={28} className="text-amber-400" />
              </div>
              <button className="text-slate-600 hover:text-white transition-colors">
                <MoreVertical size={20} />
              </button>
            </div>
            <h3 className="text-2xl font-black text-white mb-2">{cls.name}</h3>
            <div className="flex items-center gap-3 mb-8">
              <span className="bg-white/5 px-3 py-1 rounded-lg text-slate-400 text-[10px] font-black uppercase tracking-widest border border-white/5">{cls.code}</span>
              <span className="text-slate-600 text-[10px] font-black uppercase tracking-widest">• {cls.semester}</span>
            </div>
            <div className="flex items-center justify-between pt-8 border-t border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center text-[10px] font-bold text-white">T</div>
                <span className="text-slate-500 text-xs font-bold uppercase tracking-tighter">ID: {cls.teacherId}</span>
              </div>
              <div className="flex items-center gap-1.5 text-amber-500 text-xs font-black uppercase tracking-widest">
                <Users size={14} />
                {cls.students.length} Enrolled
              </div>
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
        <h2 className="text-4xl font-black text-white tracking-tight">Root <span className="text-amber-500">Access</span></h2>
        <p className="text-slate-400 font-medium mt-1 uppercase text-xs tracking-[0.2em]">Administrative Profile & Core Settings</p>
      </div>

      <div className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-[2.5rem] p-12 mb-8 flex flex-col items-center text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-600/5 rounded-full blur-[100px] -mr-32 -mt-32" />
        <div className="relative group">
          <div className="w-32 h-32 bg-gradient-to-tr from-amber-500 to-orange-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl transform group-hover:-rotate-6 transition-transform">
            <span className="text-white font-black text-4xl">{getInitials(user?.name || "AD")}</span>
          </div>
          <div className="absolute -bottom-2 -right-2 bg-amber-500 w-8 h-8 rounded-full border-4 border-slate-950 flex items-center justify-center">
            <ShieldCheck size={14} className="text-white" />
          </div>
        </div>
        <h3 className="text-3xl font-black text-white mt-8 tracking-tight">{user?.name}</h3>
        <p className="text-amber-500 font-black uppercase text-xs tracking-[0.4em] mt-3">Level 10 Admin • System Architect</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {[
          { icon: ShieldCheck, label: "Encryption Keys", sub: "Manage SSL & AES Settings", color: "text-blue-500" },
          { icon: Database, label: "Cloud Backups", sub: "Recovery & Snapshot Control", color: "text-emerald-500" },
          { icon: Activity, label: "Audit Trails", sub: "Complete Action History", color: "text-indigo-500" },
          { icon: Settings, label: "Core Config", sub: "Global Platform Parameters", color: "text-slate-400" },
        ].map((item, idx) => (
          <button key={idx} className="flex items-center justify-between p-6 bg-white/5 hover:bg-white/10 border border-white/5 rounded-3xl transition-all group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-950 rounded-2xl flex items-center justify-center border border-white/5">
                <item.icon size={20} className={item.color} />
              </div>
              <div className="text-left">
                <p className="text-white font-bold">{item.label}</p>
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-tighter">{item.sub}</p>
              </div>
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
        Terminate Root Session
      </button>
    </div>
  );
}

// ========== MAIN DASHBOARD ==========

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");
  const isDesktop = useMediaQuery(1024);

  const navItems = [
    { id: "dashboard", label: "Root", icon: Layout },
    { id: "classes", label: "Nexus", icon: BookOpen },
    { id: "teachers", label: "Faculty", icon: Briefcase },
    { id: "calendar", label: "Events", icon: Calendar },
    { id: "account", label: "Settings", icon: User },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard": return <DashboardScreen onNavigate={setActiveTab} />;
      case "classes": return <ClassesScreen />;
      case "account": return <AccountScreen />;
      default: return <div className="p-10 text-slate-500 font-bold uppercase tracking-[0.2em]">Authenticating Core Access...</div>;
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] flex">
      {/* Sidebar */}
      {isDesktop && (
        <aside className="w-80 border-r border-white/5 bg-slate-950/50 backdrop-blur-3xl flex flex-col p-8 fixed h-full z-50">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-amber-600 rounded-xl flex items-center justify-center shadow-lg shadow-amber-600/20">
              <ShieldCheck size={20} className="text-white" />
            </div>
            <span className="text-2xl font-black text-white tracking-tighter italic">ADMIN<span className="text-amber-500">CORE</span></span>
          </div>

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 ${
                  activeTab === item.id
                    ? "bg-amber-600 text-white shadow-xl shadow-amber-600/20 font-bold"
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
              <div className="w-12 h-12 bg-gradient-to-tr from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-white font-black text-sm">{getInitials(user?.name || "AD")}</span>
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-white truncate">{user?.name}</p>
                <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest">SUPER USER</p>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* Main Content */}
      <main className={`flex-1 ${isDesktop ? "ml-80" : "pb-24"}`}>
        {!isDesktop && (
          <header className="h-20 bg-slate-950/50 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-6 sticky top-0 z-40">
            <span className="text-xl font-black text-white italic text-amber-500 tracking-tighter">ADMINCORE</span>
            <div className="w-10 h-10 bg-gradient-to-tr from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-black text-[10px]">{getInitials(user?.name || "AD")}</span>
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
                activeTab === item.id ? "text-amber-500" : "text-slate-600"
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
