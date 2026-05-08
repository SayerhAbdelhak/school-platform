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
  FileText,
  AlertCircle,
} from "lucide-react";
import { mockClasses, mockGrades, mockEvents, mockStudents } from "../utils/mockData";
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
    <div className="bg-bg-surface backdrop-blur-md border border-border-subtle rounded-xl p-3 md:p-5 hover:border-border-subtle transition-all group relative overflow-hidden text-left">
      <div className={`w-8 h-8 md:w-10 md:h-10 rounded-lg ${color} flex items-center justify-center mb-4`}>
        <Icon size={16} className="text-text-primary" />
      </div>
      <p className="text-text-secondary text-[9px] md:text-[10px] font-black uppercase tracking-wider md:tracking-[0.2em]">{label}</p>
      <p className="text-lg md:text-xl font-bold text-text-primary mt-1 tracking-tight">{value}</p>
    </div>
  );
}

// ========== SCREENS ==========

function DashboardScreen({ teacherClasses, onNavigate }) {
  const todayClasses = teacherClasses.slice(0, 2);

  return (
    <div className="px-6 py-8 animate-fade-in max-w-6xl mx-auto">
      <div className="mb-10 text-left">
        <h2 className="text-2xl font-bold text-text-primary tracking-tight">Faculty <span className="text-text-secondary">Operations</span></h2>
        <p className="text-text-secondary font-bold mt-1 uppercase text-[10px] tracking-[0.2em]">Institutional Terminal • Access Level 2</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatCard label="ASSIGNED COURSES" value={teacherClasses.length} icon={BookOpen} color="bg-bg-surface border border-border-subtle" />
        <StatCard label="TOTAL STUDENTS" value="142" icon={Users} color="bg-bg-surface border border-border-subtle" />
        <StatCard label="UNGRADED SUBMISSIONS" value="28" icon={FileText} color="bg-bg-surface border border-border-subtle" />
        <StatCard label="SYSTEM STATUS" value="STABLE" icon={ShieldCheck} color="bg-bg-surface border border-border-subtle" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-bg-surface backdrop-blur-md border border-border-subtle rounded-2xl p-6 text-left">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-bold text-text-primary uppercase tracking-widest flex items-center gap-2">
              <Calendar size={16} className="text-blue-500" />
              Upcoming Sessions
            </h3>
          </div>
          <div className="space-y-3">
            {todayClasses.map((cls, idx) => (
              <div key={idx} className="flex items-center gap-4 p-4 bg-bg-main border border-border-subtle rounded-xl hover:border-blue-500/30 transition-all group">
                <div className="text-center min-w-[60px]">
                  <p className="text-[10px] font-black text-text-secondary uppercase tracking-tighter leading-none text-blue-500">ROOM</p>
                  <p className="text-sm font-bold text-text-primary mt-1 leading-none">302-B</p>
                </div>
                <div className="h-8 w-px bg-border-subtle" />
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-text-primary group-hover:text-blue-400 transition-colors">{cls.name}</h4>
                  <p className="text-[10px] text-text-secondary font-bold uppercase tracking-widest mt-0.5">{cls.code} • Start {cls.time.split(' ')[0]}</p>
                </div>
                <ChevronRight size={14} className="text-text-secondary" />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-bg-surface backdrop-blur-md border border-border-subtle rounded-2xl p-6 text-left">
          <h3 className="text-sm font-bold text-text-primary uppercase tracking-widest mb-6 flex items-center gap-2">
            <AlertCircle size={16} className="text-amber-500" />
            Admin Alerts
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-bg-main border border-border-subtle rounded-xl">
              <p className="text-text-secondary text-[10px] font-black uppercase tracking-widest">Grading</p>
              <p className="text-text-primary text-xs font-bold mt-1 leading-relaxed text-text-secondary">Final grades for Term A due by Oct 31st, 23:59.</p>
            </div>
            <div className="p-4 bg-bg-main border border-border-subtle rounded-xl">
              <p className="text-text-secondary text-[10px] font-black uppercase tracking-widest">Maintenance</p>
              <p className="text-text-primary text-xs font-bold mt-1 leading-relaxed text-text-secondary">Course resource portal will be offline Sunday for update.</p>
            </div>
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
      <div className="px-4 md:px-6 py-8 animate-fade-in max-w-6xl mx-auto text-left">
        <button onClick={() => setSelectedClass(null)} className="flex items-center gap-2 text-text-secondary hover:text-text-primary mb-8 transition-colors group">
          <ArrowLeft size={16} />
          <span className="text-[10px] font-black uppercase tracking-[0.2em]">Class Directory</span>
        </button>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-2xl font-bold text-text-primary tracking-tight">{selectedClass.name}</h2>
            <p className="text-text-secondary font-bold mt-1 uppercase text-[10px] tracking-[0.2em]">{selectedClass.code} • Grade Register</p>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-text-primary font-bold py-2.5 px-6 rounded-lg transition-all shadow-lg flex items-center gap-2 text-xs uppercase tracking-widest w-full lg:w-auto justify-center">
            <Plus size={14} />
            Add Entry
          </button>
        </div>

        <div className="bg-bg-surface backdrop-blur-md border border-border-subtle rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[500px]">
              <thead className="bg-bg-main border-b border-border-subtle">
                <tr>
                  <th className="px-6 py-4 text-[10px] font-black text-text-secondary uppercase tracking-widest">Assessment</th>
                  <th className="px-6 py-4 text-[10px] font-black text-text-secondary uppercase tracking-widest">Weight</th>
                  <th className="px-6 py-4 text-[10px] font-black text-text-secondary uppercase tracking-widest">Mean Score</th>
                  <th className="px-6 py-4 text-[10px] font-black text-text-secondary uppercase tracking-widest text-right">Options</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {classGrades.map((grade, idx) => (
                  <tr key={idx} className="hover:bg-bg-surface transition-colors group">
                    <td className="px-6 py-4">
                      <p className="text-text-primary text-sm font-bold">{grade.assignment}</p>
                      <p className="text-text-secondary text-[9px] font-bold mt-0.5 uppercase tracking-tighter">{formatDate(grade.date)}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-text-secondary text-[10px] font-bold uppercase">{grade.weight}%</span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-text-primary text-sm font-bold">{grade.score}/{grade.maxScore}</p>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-blue-500 hover:text-blue-400 font-bold text-[10px] uppercase tracking-widest">Adjust</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 md:px-6 py-8 animate-fade-in max-w-6xl mx-auto text-left">
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-text-primary tracking-tight">Assigned <span className="text-text-secondary">Modules</span></h2>
        <p className="text-text-secondary font-bold mt-1 uppercase text-[10px] tracking-[0.2em]">Course Catalog • Instruction Control</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {teacherClasses.map((cls) => (
          <div key={cls.id} onClick={() => setSelectedClass(cls)} className="bg-bg-surface backdrop-blur-md border border-border-subtle rounded-xl p-6 hover:border-blue-500/50 transition-all cursor-pointer group">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 bg-bg-surface rounded-lg flex items-center justify-center border border-border-subtle group-hover:bg-blue-600 transition-colors">
                <BookOpen size={20} className="text-text-secondary group-hover:text-text-primary" />
              </div>
              <span className="text-[9px] font-black text-text-secondary uppercase tracking-widest">{cls.semester}</span>
            </div>
            <h3 className="text-lg font-bold text-text-primary mb-1 group-hover:text-blue-400 transition-colors">{cls.name}</h3>
            <p className="text-text-secondary text-[10px] font-bold uppercase tracking-widest mb-6">{cls.code}</p>
            <div className="pt-4 border-t border-border-subtle flex items-center justify-between">
              <div className="flex items-center gap-2 text-text-secondary text-[10px] font-bold uppercase tracking-tighter">
                <Users size={12} />
                {cls.students.length} Enrolled
              </div>
              <button className="text-blue-500 text-[9px] font-black uppercase tracking-widest flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Open Ledger <ChevronRight size={10} />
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
    <div className="px-6 py-8 animate-fade-in max-w-6xl mx-auto text-left">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-bold text-text-primary tracking-tight">Academic <span className="text-text-secondary">Event Log</span></h2>
        <p className="text-text-secondary font-bold mt-1 uppercase text-[10px] tracking-[0.2em]">Institutional Scheduler • Read Only Access</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {mockEvents.map((event, idx) => (
          <div key={idx} className="bg-bg-surface border border-border-subtle rounded-xl p-5 flex items-center gap-5">
            <div className="w-14 h-14 bg-bg-main border border-border-subtle rounded-xl flex flex-col items-center justify-center text-center">
              <p className="text-[9px] font-black text-text-secondary uppercase">{event.date.split('-')[1]}</p>
              <p className="text-lg font-bold text-text-primary leading-none">{event.date.split('-')[2]}</p>
            </div>
            <div className="flex-1">
              <h4 className="text-text-primary text-sm font-bold uppercase tracking-wide">{event.title}</h4>
              <p className="text-[10px] text-text-secondary font-bold uppercase tracking-widest mt-0.5">{event.type} • Room 204</p>
            </div>
            <div className="px-3 py-1 bg-bg-surface rounded text-[9px] font-black text-text-secondary uppercase tracking-widest">{event.time}</div>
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
        <h2 className="text-2xl font-bold text-text-primary tracking-tight">Faculty <span className="text-text-secondary">Configuration</span></h2>
        <p className="text-text-secondary font-bold mt-1 uppercase text-[10px] tracking-[0.2em]">Security Authorization & Preferences</p>
      </div>

      <div className="bg-bg-surface backdrop-blur-md border border-border-subtle rounded-2xl p-6 md:p-10 mb-8 flex flex-col md:flex-row items-center gap-6 md:gap-8 text-center md:text-left">
        <div className="w-20 h-20 md:w-24 md:h-24 bg-bg-main border border-border-subtle rounded-2xl flex items-center justify-center shadow-2xl">
          <span className="text-text-primary font-black text-2xl md:text-3xl">{getInitials(user?.name || "")}</span>
        </div>
        <div className="flex-1">
          <h3 className="text-xl md:text-2xl font-bold text-text-primary tracking-tight">{user?.name}</h3>
          <p className="text-blue-500 font-black uppercase text-[10px] tracking-[0.3em] mt-1">Faculty ID: {user?.id} • Active Status</p>
          <div className="flex justify-center md:justify-start gap-2 mt-4">
            <span className="bg-bg-main border border-border-subtle px-3 py-1.5 rounded-lg text-text-secondary text-[9px] font-bold uppercase tracking-widest">{user?.email}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 text-left">
        {[
          { icon: ShieldCheck, label: "Security & 2FA", sub: "Terminal Access Control" },
          { icon: Settings, label: "Interface Tuning", sub: "System UI Customization" },
          { icon: Bell, label: "Notification Node", sub: "Priority Alert Settings" },
          { icon: Layout, label: "Layout Manager", sub: "Grid & Widget Config" },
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
        Deauthorize Faculty Session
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
    { id: "account", label: "Settings", icon: User },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard": return <DashboardScreen teacherClasses={teacherClasses} onNavigate={setActiveTab} />;
      case "classes": return <ClassesScreen teacherClasses={teacherClasses} />;
      case "calendar": return <CalendarScreen />;
      case "account": return <AccountScreen />;
      default: return <div className="p-10 text-text-secondary font-bold uppercase tracking-[0.2em]">Decompressing Assets...</div>;
    }
  };

  return (
    <div className="min-h-screen bg-bg-main flex">
      {isDesktop && (
        <aside className="w-72 border-r border-border-subtle bg-bg-sidebar flex flex-col p-6 fixed h-full z-50">
          <div className="flex items-center gap-3 mb-10 pl-2 text-left">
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

          <div className="pt-6 border-t border-border-subtle text-left">
            <div className="flex items-center gap-3 mb-6 pl-2">
              <div className="w-10 h-10 bg-bg-surface rounded-lg flex items-center justify-center border border-border-subtle">
                <span className="text-text-primary font-black text-xs">{getInitials(user?.name || "")}</span>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-text-primary truncate">{user?.name}</p>
                <p className="text-[9px] font-black text-text-secondary uppercase tracking-widest leading-none mt-1">FACULTY</p>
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
            <div /> // Spacer
          )}
          <div className="flex items-center gap-3">
            <ThemeToggle className="bg-transparent border-none hover:bg-bg-surface" />
            {!isDesktop && (
              <div className="w-8 h-8 bg-bg-surface rounded border border-border-subtle flex items-center justify-center text-left">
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
