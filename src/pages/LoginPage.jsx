import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Mail, Lock, Eye, EyeOff, ShieldCheck, AlertCircle, ArrowRight } from "lucide-react";
import { demoCredentials } from "../utils/mockData";
import ThemeToggle from "../components/Common/ThemeToggle";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoading, error, user } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    login(email, password);
  };

  useEffect(() => {
    if (user) {
      const roleMap = {
        student: "/student-dashboard",
        teacher: "/teacher-dashboard",
        admin: "/admin-dashboard",
      };
      navigate(roleMap[user.role] || "/", { replace: true });
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen bg-bg-main flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,_var(--tw-gradient-from),_transparent_40%)] from-blue-900/20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,_var(--tw-gradient-from),_transparent_40%)] from-slate-900/30" />
      
      {/* Theme Toggle Positioned Top Right */}
      <div className="absolute top-6 right-6 z-50">
        <ThemeToggle className="bg-bg-surface border-border-subtle" />
      </div>

      <div className="w-full max-w-[400px] z-10">
        {/* Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-bg-surface border border-border-subtle rounded-xl mb-4 shadow-xl">
            <ShieldCheck size={24} className="text-blue-500" />
          </div>
          <h1 className="text-2xl font-bold text-text-primary tracking-tight mb-1">
            EDU<span className="text-text-secondary font-medium">FLOW</span>
          </h1>
          <p className="text-text-secondary text-[10px] font-semibold uppercase tracking-[0.4em]">
            Institutional Terminal
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-bg-surface backdrop-blur-2xl border border-border-subtle rounded-xl p-8 shadow-2xl">
          {error && (
            <div className="bg-red-500/5 border border-red-500/10 rounded-lg p-3 flex gap-3 items-center mb-6 animate-fade-in">
              <AlertCircle size={14} className="text-red-500" />
              <p className="text-red-400 text-[11px] font-semibold uppercase tracking-tight">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5 text-left">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest ml-1">
                Portal Identity
              </label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={14} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Official Email Address"
                  className="w-full bg-bg-main border border-border-subtle rounded-lg py-3 pl-11 pr-4 text-text-primary placeholder-slate-700 focus:outline-none focus:border-blue-500/40 transition-all text-sm font-normal"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest ml-1">
                Security Key
              </label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={14} />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full bg-bg-main border border-border-subtle rounded-lg py-3 pl-11 pr-11 text-text-primary placeholder-slate-700 focus:outline-none focus:border-blue-500/40 transition-all text-sm font-normal"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-500 text-text-primary font-bold py-3.5 rounded-lg transition-all shadow-lg flex items-center justify-center gap-2 group disabled:opacity-50 uppercase text-[11px] tracking-[0.2em] mt-2"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <span>Establish Connection</span>
              )}
            </button>
          </form>

          {/* Quick Access */}
          <div className="mt-8 pt-6 border-t border-border-subtle">
            <div className="grid grid-cols-3 gap-2">
              {demoCredentials.map((cred) => (
                <button
                  key={cred.role}
                  onClick={() => { setEmail(cred.email); setPassword(cred.password); }}
                  className="py-2 bg-white/5 hover:bg-white/10 border border-border-subtle rounded-md text-text-secondary hover:text-text-primary text-[9px] font-bold uppercase transition-all tracking-widest"
                >
                  {cred.role}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
