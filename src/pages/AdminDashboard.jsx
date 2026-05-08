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
  MoreVertical,
  Briefcase,
  TrendingUp,
  Cpu,
  Database,
  Activity,
  ArrowUpRight,
  Shield,
  Server,
  Key,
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

function StatCard({ label, value, icon: Icon, color }) {
  return (
    <div className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-xl p-3 md:p-5 hover:border-white/10 transition-all group relative overflow-hidden text-left">
      <div className={`w-8 h-8 md:w-10 md:h-10 rounded-lg ${color} flex items-center justify-center mb-4`}>
        <Icon size={16} className="text-white" />
      </div>
      <p className="text-slate-500 text-[9px] md:text-[10px] font-black uppercase tracking-wider md:tracking-[0.2em]">{label}</p>
      <p className="text-lg md:text-xl font-bold text-white mt-1 tracking-tight">{value}</p>
    </div>
  );
}

// ========== SCREENS ==========

function DashboardScreen() {
  const systemMetrics = [
    { label: "CPU UTILIZATION", value: "14.2%", icon: Cpu, color: "bg-slate-800 border border-white/10" },
    { label: "MEMORY STACK", value: "4.8 GB", icon: Database, color: "bg-slate-800 border border-white/10" },
    { label: "ACTIVE NODES", value: "08/08", icon: Activity, color: "bg-slate-800 border border-white/10" },
    { label: "UPTIME", value: "99.99%", icon: Shield, color: "bg-slate-800 border border-white/10" },
  ];

  const recentLogs = [
    { event: "Encryption Key Rotation", user: "SYSTEM", time: "14m ago", status: "success" },
    { event: "Faculty Credential Audit", user: "Admin", time: "1h ago", status: "success" },
    { event: "Remote Backup Sync", user: "Automated", time: "4h ago", status: "success" },
    { event: "Firewall Node Ping", user: "SYSTEM", time: "6h ago", status: "warning" },
  ];

  return (
    <div className="px-6 py-8 animate-fade-in max-w-6xl mx-auto">
      <div className="mb-10 text-left">
        <h2 className="text-2xl font-bold text-white tracking-tight">System <span className="text-slate-500">Infrastructure</span></h2>
        <p className="text-slate-500 font-bold mt-1 uppercase text-[10px] tracking-[0.2em]">Root Terminal • Kernel v4.2.0-LTS</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {systemMetrics.map((metric, idx) => (
          <StatCard key={idx} {...metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-2xl p-6 text-left">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
              <Clock size={16} className="text-blue-500" />
              Live Process Monitor
            </h3>
          </div>
          <div className="space-y-3">
            {recentLogs.map((log, idx) => (
              <div key={idx} className="flex items-center gap-4 p-4 bg-slate-950 border border-white/5 rounded-xl hover:border-blue-500/30 transition-all group">
                <div className={`w-2 h-2 rounded-full ${log.status === 'success' ? 'bg-emerald-500' : 'bg-amber-500'} shadow-[0_0_8px_rgba(16,185,129,0.4)]`} />
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{log.event}</h4>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">{log.user} • {log.time}</p>
                </div>
                <ArrowUpRight size={14} className="text-slate-700 group-hover:text-white" />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-2xl p-6 text-left">
          <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-6 flex items-center gap-2">
            <Server size={16} className="text-blue-500" />
            Node Status
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 text-[10px] font-bold uppercase">Main Database</span>
              <span className="text-emerald-500 text-[10px] font-black tracking-widest">ONLINE</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 text-[10px] font-bold uppercase">Auth Service</span>
              <span className="text-emerald-500 text-[10px] font-black tracking-widest">ONLINE</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 text-[10px] font-bold uppercase">Asset CDN</span>
              <span className="text-blue-500 text-[10px] font-black tracking-widest">SYNCING</span>
            </div>
            <div className="pt-4 mt-4 border-t border-white/5">
              <button className="w-full py-2 bg-blue-600/10 border border-blue-500/20 rounded-lg text-blue-500 text-[9px] font-black uppercase tracking-[0.2em] hover:bg-blue-600 hover:text-white transition-all">Flush DNS Cache</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ClassesScreen() {
  return (
    <div className="px-6 py-8 animate-fade-in max-w-6xl mx-auto text-left">
      <div className="mb-10 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Core <span className="text-slate-500">Nexus</span></h2>
          <p className="text-slate-500 font-bold mt-1 uppercase text-[10px] tracking-[0.2em]">Data Federation • Centralized Registry</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded-lg transition-all shadow-lg flex items-center gap-2 text-xs uppercase tracking-widest">
          <Plus size={14} />
          Manual Entry
        </button>
      </div>

      <div className="relative mb-8 group">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-700 group-focus-within:text-blue-500 transition-colors" size={18} />
        <input
          type="text"
          placeholder="Global Registry Scan (Query ID, Name, or Node)..."
          className="w-full bg-slate-900 border border-white/5 rounded-xl py-4 pl-16 pr-6 text-white placeholder-slate-700 focus:outline-none focus:border-blue-500/50 transition-all text-sm font-medium"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockClasses.map((cls) => (
          <div key={cls.id} className="bg-slate-900/40 border border-white/5 rounded-xl p-6 hover:border-blue-500/30 transition-all group">
            <div className="flex justify-between items-start mb-6">
              <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center border border-white/5">
                <BookOpen size={18} className="text-slate-500" />
              </div>
              <button className="text-slate-700 hover:text-white transition-colors">
                <MoreVertical size={16} />
              </button>
            </div>
            <h3 className="text-lg font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">{cls.name}</h3>
            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-6">{cls.code} • Institutional Node</p>
            <div className="pt-4 border-t border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-500 text-[10px] font-bold uppercase tracking-tighter">
                <Users size={12} />
                {cls.students.length} Records Linked
              </div>
              <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">L-ID: {cls.teacherId}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CalendarScreen() {
  return (
    <div className="px-6 py-8 animate-fade-in max-w-6xl mx-auto text-left">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-bold text-white tracking-tight">Global <span className="text-slate-500">Event Scheduler</span></h2>
        <p className="text-slate-500 font-bold mt-1 uppercase text-[10px] tracking-[0.2em]">Institutional Master Log • Admin Authorized</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {mockEvents.map((event, idx) => (
          <div key={idx} className="bg-slate-900/40 border border-white/5 rounded-xl p-5 flex items-center gap-5">
            <div className="w-14 h-14 bg-slate-950 border border-white/5 rounded-xl flex flex-col items-center justify-center text-center">
              <p className="text-[9px] font-black text-slate-600 uppercase">{event.date.split('-')[1]}</p>
              <p className="text-lg font-bold text-white leading-none">{event.date.split('-')[2]}</p>
            </div>
            <div className="flex-1">
              <h4 className="text-white text-sm font-bold uppercase tracking-wide">{event.title}</h4>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">{event.type} • Status: Deployed</p>
            </div>
            <button className="text-slate-700 hover:text-white transition-colors">
              <Settings size={14} />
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

  return (
    <div className="px-4 md:px-6 py-8 animate-fade-in max-w-4xl mx-auto text-left">
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-white tracking-tight">Root <span className="text-slate-500">Terminal Config</span></h2>
        <p className="text-slate-500 font-bold mt-1 uppercase text-[10px] tracking-[0.2em]">Administrative Authorization • Kernel v4.2.0</p>
      </div>

      <div className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-2xl p-6 md:p-10 mb-8 flex flex-col md:flex-row items-center gap-6 md:gap-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600/5 rounded-full blur-[80px]" />
        <div className="w-20 h-20 md:w-24 md:h-24 bg-slate-950 border border-white/10 rounded-2xl flex items-center justify-center shadow-2xl z-10">
          <span className="text-white font-black text-2xl md:text-3xl">{getInitials(user?.name || "AD")}</span>
        </div>
        <div className="flex-1 z-10 text-center md:text-left">
          <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">{user?.name}</h3>
          <p className="text-blue-500 font-black uppercase text-[10px] tracking-[0.3em] mt-1">SUPER USER • Institutional Architect</p>
          <div className="flex justify-center md:justify-start gap-2 mt-4">
            <span className="bg-white/5 border border-white/5 px-3 py-1.5 rounded-lg text-slate-400 text-[9px] font-bold uppercase tracking-widest">{user?.email}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {[
          { icon: Key, label: "Encryption Stack", sub: "AES-256 Key Management" },
          { icon: ShieldCheck, label: "Access Control", sub: "Role-Based Permissions" },
          { icon: Database, label: "Snapshot Manager", sub: "System Recovery Hub" },
          { icon: Activity, label: "Audit Stream", sub: "Real-time Action Logs" },
        ].map((item, idx) => (
          <button key={idx} className="flex items-center justify-between p-5 bg-slate-900/40 border border-white/5 rounded-xl transition-all hover:bg-slate-800 group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-slate-950 rounded-lg flex items-center justify-center border border-white/5">
                <item.icon size={16} className="text-slate-400 group-hover:text-blue-400" />
              </div>
              <div>
                <p className="text-white text-sm font-bold">{item.label}</p>
                <p className="text-slate-500 text-[9px] font-bold uppercase tracking-tight">{item.sub}</p>
              </div>
            </div>
            <ChevronRight size={16} className="text-slate-700 group-hover:text-white" />
          </button>
        ))}
      </div>

      <button
        onClick={() => { logout(); navigate("/login"); }}
        className="w-full bg-red-600/10 hover:bg-red-600/20 text-red-500 font-bold py-5 rounded-xl border border-red-500/20 transition-all flex items-center justify-center gap-3 uppercase text-[10px] tracking-[0.2em]"
      >
        <LogOut size={16} />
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
    { id: "calendar", label: "Events", icon: Calendar },
    { id: "account", label: "Settings", icon: User },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard": return <DashboardScreen />;
      case "classes": return <ClassesScreen />;
      case "calendar": return <CalendarScreen />;
      case "account": return <AccountScreen />;
      default: return <div className="p-10 text-slate-500 font-bold uppercase tracking-[0.2em]">Securing Kernel...</div>;
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] flex">
      {isDesktop && (
        <aside className="w-72 border-r border-white/5 bg-slate-950 flex flex-col p-6 fixed h-full z-50">
          <div className="flex items-center gap-3 mb-10 pl-2 text-left">
            <div className="w-8 h-8 bg-slate-900 border border-white/10 rounded flex items-center justify-center shadow-2xl">
              <ShieldCheck size={16} className="text-blue-500" />
            </div>
            <span className="text-lg font-black text-white tracking-tighter">EDU<span className="text-slate-500">FLOW</span></span>
          </div>

          <nav className="flex-1 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-lg transition-all ${
                  activeTab === item.id
                    ? "bg-blue-600 text-white font-bold shadow-lg"
                    : "text-slate-500 hover:text-white hover:bg-white/5 font-medium"
                }`}
              >
                <item.icon size={18} />
                <span className="text-[11px] uppercase tracking-[0.2em]">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="pt-6 border-t border-white/5 text-left">
            <div className="flex items-center gap-3 mb-6 pl-2">
              <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center border border-white/5">
                <span className="text-white font-black text-xs">{getInitials(user?.name || "AD")}</span>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-white truncate">{user?.name}</p>
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest leading-none mt-1">SUPER USER</p>
              </div>
            </div>
            <button onClick={() => logout()} className="w-full flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-red-600/10 hover:text-red-500 text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] border border-white/5 rounded-lg transition-all">
              <LogOut size={14} />
              Sign Out
            </button>
          </div>
        </aside>
      )}

      <main className={`flex-1 ${isDesktop ? "ml-72" : "pb-24"}`}>
        {!isDesktop && (
          <header className="h-16 bg-slate-950/80 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-6 sticky top-0 z-40 text-left">
            <span className="text-md font-black text-white italic">EDU<span className="text-slate-500">FLOW</span></span>
            <div className="w-8 h-8 bg-slate-800 rounded border border-white/10 flex items-center justify-center">
              <span className="text-white font-black text-[9px]">{getInitials(user?.name || "AD")}</span>
            </div>
          </header>
        )}
        <div className="max-w-[1400px] mx-auto min-h-screen text-left">
          {renderContent()}
        </div>
      </main>

      {!isDesktop && (
        <nav className="fixed bottom-0 left-0 right-0 bg-slate-950/95 backdrop-blur-2xl border-t border-white/5 px-6 py-4 flex items-center justify-around z-50">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1.5 transition-all ${
                activeTab === item.id ? "text-blue-500" : "text-slate-600"
              }`}
            >
              <item.icon size={20} />
              <span className="text-[9px] font-black uppercase tracking-tighter">{item.label}</span>
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
