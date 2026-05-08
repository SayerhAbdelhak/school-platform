import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Mail, Lock, Eye, EyeOff, ShieldCheck, AlertCircle, ArrowRight } from "lucide-react";
import { demoCredentials } from "../utils/mockData";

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
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-from),_transparent_50%)] from-slate-900/50" />
      
      <div className="w-full max-w-[420px] z-10">
        {/* Brand */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-slate-900 border border-white/10 rounded-xl mb-6 shadow-2xl">
            <ShieldCheck size={28} className="text-blue-500" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">
            EDU<span className="text-slate-500">FLOW</span>
          </h1>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.3em]">
            Academic Management System
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-slate-900/40 backdrop-blur-2xl border border-white/5 rounded-2xl p-8 shadow-2xl">
          {error && (
            <div className="bg-red-500/5 border border-red-500/10 rounded-lg p-4 flex gap-3 items-center mb-6 animate-fade-in">
              <AlertCircle size={16} className="text-red-500" />
              <p className="text-red-400 text-xs font-bold uppercase tracking-tight">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                Portal Identifier
              </label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 transition-colors" size={16} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Official Email Address"
                  className="w-full bg-slate-950 border border-white/5 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-slate-700 focus:outline-none focus:border-blue-500/50 transition-all text-sm font-medium"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  Access Key
                </label>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 transition-colors" size={16} />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Security Password"
                  className="w-full bg-slate-950 border border-white/5 rounded-xl py-3.5 pl-12 pr-12 text-white placeholder-slate-700 focus:outline-none focus:border-blue-500/50 transition-all text-sm font-medium"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 group disabled:opacity-50 uppercase text-xs tracking-widest"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Sign In to Terminal</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Quick Access */}
          <div className="mt-10 pt-8 border-t border-white/5">
            <p className="text-[9px] text-center font-bold text-slate-600 uppercase tracking-[0.2em] mb-4">
              Select Role Entry Point
            </p>
            <div className="grid grid-cols-3 gap-2">
              {demoCredentials.map((cred) => (
                <button
                  key={cred.role}
                  onClick={() => { setEmail(cred.email); setPassword(cred.password); }}
                  className="py-2.5 px-1 bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg text-slate-500 hover:text-white text-[9px] font-bold uppercase transition-all tracking-tighter"
                >
                  {cred.role}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="text-center mt-8 text-slate-700 text-[10px] font-bold uppercase tracking-widest">
          Institutional Security Framework v2.4
        </p>
      </div>
    </div>
  );
}
