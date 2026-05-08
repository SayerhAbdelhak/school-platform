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
  FileText,
  AlertCircle,
} from "lucide-react";
import { mockClasses, mockGrades, mockEvents } from "../utils/mockData";
import ThemeToggle from "../components/Common/ThemeToggle";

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
    <div className="bg-bg-surface backdrop-blur-md border border-border-subtle rounded-xl p-3 md:p-5 hover:border-border-subtle transition-all group relative overflow-hidden">
      <div className={`w-8 h-8 md:w-10 md:h-10 rounded-lg ${color} flex items-center justify-center mb-4`}>
        <Icon size={16} className="text-text-primary" />
      </div>
      <p className="text-text-secondary text-[9px] md:text-[10px] font-black uppercase tracking-wider md:tracking-[0.2em]">{label}</p>
      <p className="text-lg md:text-xl font-bold text-text-primary mt-1 tracking-tight">{value}</p>
    </div>
  );
}

// ========== SCREENS ==========

function DashboardScreen({ user, events, grades, onNavigate }) {
  const todayClasses = useMemo(() => events.filter(e => e.type === 'lecture').slice(0, 3), [events]);
  
  return (
    <div className="px-6 py-8 animate-fade-in max-w-6xl mx-auto">
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-text-primary tracking-tight">Academic <span className="text-text-secondary">Summary</span></h2>
        <p className="text-text-secondary font-bold mt-1 uppercase text-[10px] tracking-[0.2em]">Student Terminal • Session Active</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatCard label="CUMULATIVE GPA" value="3.82" icon={TrendingUp} color="bg-bg-surface border border-border-subtle" />
        <StatCard label="EARNED CREDITS" value="12.0" icon={BookOpen} color="bg-bg-surface border border-border-subtle" />
        <StatCard label="ATTENDANCE" value="94.2%" icon={ShieldCheck} color="bg-bg-surface border border-border-subtle" />
        <StatCard label="PENDING TASKS" value="03" icon={Clock} color="bg-bg-surface border border-border-subtle" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Classes */}
        <div className="lg:col-span-2 bg-bg-surface backdrop-blur-md border border-border-subtle rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-bold text-text-primary uppercase tracking-widest flex items-center gap-2">
              <Calendar size={16} className="text-blue-500" />
              Daily Schedule
            </h3>
          </div>
          <div className="space-y-3">
            {todayClasses.map((cls, idx) => (
              <div key={idx} className="flex items-center gap-4 p-4 bg-bg-main border border-border-subtle rounded-xl hover:border-blue-500/30 transition-all group">
                <div className="text-center min-w-[60px]">
                  <p className="text-[10px] font-black text-text-secondary uppercase tracking-tighter leading-none">Start</p>
                  <p className="text-sm font-bold text-text-primary mt-1 leading-none">{cls.time.split(' ')[0]}</p>
                </div>
                <div className="h-8 w-px bg-border-subtle" />
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-text-primary group-hover:text-blue-400 transition-colors">{cls.title}</h4>
                  <p className="text-[10px] text-text-secondary font-bold uppercase tracking-widest mt-0.5">Section A-102 • Lecture Hall</p>
                </div>
                <div className="px-3 py-1 bg-bg-surface rounded text-[9px] font-black text-text-secondary uppercase tracking-widest">Ongoing</div>
              </div>
            ))}
          </div>
        </div>

        {/* System Notices */}
        <div className="bg-bg-surface backdrop-blur-md border border-border-subtle rounded-2xl p-6">
          <h3 className="text-sm font-bold text-text-primary uppercase tracking-widest mb-6 flex items-center gap-2">
            <Bell size={16} className="text-amber-500" />
            Bulletins
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-xl">
              <p className="text-amber-500 text-[10px] font-black uppercase tracking-widest">Urgent</p>
              <p className="text-text-primary text-xs font-bold mt-1 leading-relaxed">Midterm registration window closes in 48 hours.</p>
            </div>
            <div className="p-4 bg-bg-main border border-border-subtle rounded-xl">
              <p className="text-text-secondary text-[10px] font-black uppercase tracking-widest">Library</p>
              <p className="text-text-primary text-xs font-bold mt-1 leading-relaxed text-text-secondary">New digital archives accessible via student portal.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ClassesScreen() {
  return (
    <div className="px-6 py-8 animate-fade-in max-w-6xl mx-auto">
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-text-primary tracking-tight">Active <span className="text-text-secondary">Modules</span></h2>
        <p className="text-text-secondary font-bold mt-1 uppercase text-[10px] tracking-[0.2em]">Curriculum Enrollment • Fall 2024</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockClasses.map((cls) => (
          <div key={cls.id} className="bg-bg-surface backdrop-blur-md border border-border-subtle rounded-xl p-6 hover:border-blue-500/50 transition-all group cursor-pointer">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 bg-bg-surface rounded-lg flex items-center justify-center border border-border-subtle group-hover:bg-blue-600 transition-colors">
                <BookOpen size={20} className="text-text-secondary group-hover:text-text-primary" />
              </div>
              <span className="text-[9px] font-black text-text-secondary uppercase tracking-widest">Grade: A</span>
            </div>
            <h3 className="text-lg font-bold text-text-primary mb-1 group-hover:text-blue-400 transition-colors">{cls.name}</h3>
            <p className="text-text-secondary text-[10px] font-bold uppercase tracking-widest mb-6">{cls.code} • {cls.semester}</p>
            <div className="pt-4 border-t border-border-subtle flex items-center justify-between">
              <div className="flex items-center gap-2 text-text-secondary text-[10px] font-bold uppercase tracking-tighter">
                <Clock size={12} />
                {cls.time}
              </div>
              <ChevronRight size={14} className="text-text-secondary" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TimelineScreen() {
  const roadmap = [
    { week: "Week 08", event: "Midterm Evaluation Phase", status: "completed", date: "Oct 12 - Oct 18" },
    { week: "Week 09", event: "Project Proposal Submission", status: "ongoing", date: "Oct 19 - Oct 25" },
    { week: "Week 10", event: "Academic Advisory Week", status: "upcoming", date: "Oct 26 - Nov 01" },
    { week: "Week 11", event: "Late Registration - Winter Term", status: "upcoming", date: "Nov 02 - Nov 08" },
  ];

  return (
    <div className="px-4 md:px-6 py-8 animate-fade-in max-w-4xl mx-auto">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-bold text-text-primary tracking-tight">Academic <span className="text-text-secondary">Timeline</span></h2>
        <p className="text-text-secondary font-bold mt-1 uppercase text-[10px] tracking-[0.2em]">Institutional Roadmap • Milestone Tracking</p>
      </div>

      <div className="space-y-4">
        {roadmap.map((item, idx) => (
          <div key={idx} className="bg-bg-surface backdrop-blur-md border border-border-subtle rounded-xl p-4 md:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-6">
            <div className="text-left sm:text-center min-w-[80px]">
              <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest">{item.week}</p>
              <p className="text-text-secondary text-[9px] font-bold uppercase mt-1">{item.date.split(' - ')[0]}</p>
            </div>
            <div className="hidden sm:block h-10 w-px bg-border-subtle" />
            <div className="flex-1">
              <h4 className="text-sm font-bold text-text-primary uppercase tracking-wide">{item.event}</h4>
              <p className="text-[10px] text-text-secondary font-medium mt-1 leading-relaxed italic">Verified institutional milestone for all faculty and students.</p>
            </div>
            <div className={`px-3 py-1 rounded text-[9px] font-black uppercase tracking-widest ${
              item.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' :
              item.status === 'ongoing' ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20 animate-pulse' :
              'bg-bg-surface text-text-secondary border border-border-subtle'
            }`}>
              {item.status}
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
    <div className="px-4 md:px-6 py-8 animate-fade-in max-w-4xl mx-auto">
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-text-primary tracking-tight">Student <span className="text-text-secondary">Configuration</span></h2>
        <p className="text-text-secondary font-bold mt-1 uppercase text-[10px] tracking-[0.2em]">Profile Authorization & Preferences</p>
      </div>

      <div className="bg-bg-surface backdrop-blur-md border border-border-subtle rounded-2xl p-6 md:p-10 mb-8 flex flex-col md:flex-row items-center gap-6 md:gap-8 text-center md:text-left">
        <div className="w-20 h-20 md:w-24 md:h-24 bg-bg-main border border-border-subtle rounded-2xl flex items-center justify-center shadow-2xl">
          <span className="text-text-primary font-black text-2xl md:text-3xl">{getInitials(user?.name || "")}</span>
        </div>
        <div className="flex-1">
          <h3 className="text-xl md:text-2xl font-bold text-text-primary tracking-tight">{user?.name}</h3>
          <p className="text-blue-500 font-black uppercase text-[10px] tracking-[0.3em] mt-1">ID: 22883-91 • Verified Student</p>
          <div className="flex justify-center md:justify-start gap-2 mt-4">
            <span className="bg-bg-main border border-border-subtle px-3 py-1.5 rounded-lg text-text-secondary text-[9px] font-bold uppercase tracking-widest">{user?.email}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 text-left">
        {[
          { icon: ShieldCheck, label: "Identity & Encryption", sub: "Secure Token Settings" },
          { icon: FileText, label: "Academic Records", sub: "Digital Transcripts" },
          { icon: Bell, label: "Notification Nodes", sub: "Alert Configuration" },
          { icon: Settings, label: "System Interface", sub: "Terminal Preferences" },
        ].map((item, idx) => (
          <button key={idx} className="flex items-center justify-between p-5 bg-bg-surface border border-border-subtle rounded-xl transition-all hover:bg-bg-sidebar group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-bg-main rounded-lg flex items-center justify-center border border-border-subtle">
                <item.icon size={16} className="text-text-secondary group-hover:text-blue-400" />
              </div>
              <div>
                <p className="text-text-primary text-sm font-bold">{item.label}</p>
                <p className="text-text-secondary text-[9px] font-bold uppercase tracking-tight">{item.sub}</p>
              </div>
            </div>
            <ChevronRight size={16} className="text-text-secondary group-hover:text-text-primary" />
          </button>
        ))}
      </div>

      <button
        onClick={() => { logout(); navigate("/login"); }}
        className="w-full bg-red-600/10 hover:bg-red-600/20 text-red-500 font-bold py-5 rounded-xl border border-red-500/20 transition-all flex items-center justify-center gap-3 uppercase text-[10px] tracking-[0.2em]"
      >
        <LogOut size={16} />
        Terminate Student Session
      </button>
    </div>
  );
}

// ========== MAIN DASHBOARD ==========

export default function StudentDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");
  const isDesktop = useMediaQuery(1024);

  const studentGrades = mockGrades.filter(g => g.studentId === user?.id);

  const navItems = [
    { id: "dashboard", label: "Hub", icon: Layout },
    { id: "classes", label: "Modules", icon: BookOpen },
    { id: "timeline", label: "Timeline", icon: Calendar },
    { id: "account", label: "Settings", icon: User },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard": return <DashboardScreen user={user} events={mockEvents} grades={studentGrades} onNavigate={setActiveTab} />;
      case "classes": return <ClassesScreen />;
      case "timeline": return <TimelineScreen />;
      case "account": return <AccountScreen />;
      default: return <div className="p-10 text-text-secondary font-bold uppercase tracking-[0.2em]">Authenticating Portal...</div>;
    }
  };

  return (
    <div className="min-h-screen bg-bg-main flex">
      {isDesktop && (
        <aside className="w-72 border-r border-border-subtle bg-bg-sidebar flex flex-col p-6 fixed h-full z-50">
          <div className="flex items-center gap-3 mb-10 pl-2">
            <div className="w-8 h-8 bg-bg-surface border border-border-subtle rounded flex items-center justify-center shadow-2xl">
              <ShieldCheck size={16} className="text-blue-500" />
            </div>
            <span className="text-lg font-black text-text-primary tracking-tighter">EDU<span className="text-text-secondary">FLOW</span></span>
          </div>

          <nav className="flex-1 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 ${
                  activeTab === item.id
                    ? "bg-blue-600/10 text-blue-400 font-bold border border-blue-500/20"
                    : "text-text-secondary hover:text-text-primary hover:bg-bg-surface font-medium"
                }`}
              >
                <item.icon size={18} className={activeTab === item.id ? "text-blue-400" : "text-text-secondary"} />
                <span className="text-[11px] uppercase tracking-widest">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="pt-6 border-t border-border-subtle">
            <div className="flex items-center gap-3 mb-6 pl-2">
              <div className="w-10 h-10 bg-bg-surface rounded-lg flex items-center justify-center border border-border-subtle">
                <span className="text-text-primary font-black text-xs">{getInitials(user?.name || "")}</span>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-text-primary truncate">{user?.name}</p>
                <p className="text-[9px] font-black text-text-secondary uppercase tracking-widest leading-none mt-1">S-ID: 22819</p>
              </div>
            </div>
            <button onClick={() => logout()} className="w-full flex items-center justify-center gap-2 py-3 bg-bg-surface hover:bg-red-600/10 hover:text-red-500 text-text-secondary text-[10px] font-black uppercase tracking-[0.2em] border border-border-subtle rounded-lg transition-all">
              <LogOut size={14} />
              Sign Out
            </button>
          </div>
        </aside>
      )}

      <main className={`flex-1 ${isDesktop ? "ml-72" : "pb-24"}`}>
        {/* Header with Theme Toggle */}
        <header className={`h-16 flex items-center justify-between px-6 sticky top-0 z-40 ${!isDesktop ? "bg-bg-main/80 backdrop-blur-xl border-b border-border-subtle" : ""}`}>
          {!isDesktop ? (
            <span className="text-md font-black text-text-primary italic">EDU<span className="text-text-secondary">FLOW</span></span>
          ) : (
            <div /> // Spacer for desktop
          )}
          <div className="flex items-center gap-3">
            <ThemeToggle className="bg-transparent border-none hover:bg-bg-surface" />
            {!isDesktop && (
              <div className="w-8 h-8 bg-bg-surface rounded border border-border-subtle flex items-center justify-center">
                <span className="text-text-primary font-black text-[9px]">{getInitials(user?.name || "")}</span>
              </div>
            )}
          </div>
        </header>

        <div className="max-w-[1400px] mx-auto min-h-screen">
          {renderContent()}
        </div>
      </main>

      {!isDesktop && (
        <nav className="fixed bottom-0 left-0 right-0 bg-bg-main/95 backdrop-blur-2xl border-t border-border-subtle px-6 py-4 flex items-center justify-around z-50">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1.5 transition-all ${
                activeTab === item.id ? "text-blue-500" : "text-text-secondary"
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
