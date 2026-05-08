import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { LogOut, BookOpen } from "lucide-react";

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Navbar */}
      <nav className="bg-white shadow-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-slate-900 p-2 rounded-lg">
              <BookOpen size={24} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">
              School Platform
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {user?.name}
                </p>
                <p className="text-xs text-slate-600 capitalize">
                  {user?.role}
                </p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-slate-900 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">
                  {user?.name?.charAt(0)}
                </span>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors font-semibold text-sm"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            Welcome, {user?.name?.split(" ")[0]}!
          </h2>
          <p className="text-slate-600">
            Here's your admin dashboard. Features coming soon.
          </p>
        </div>

        {/* Placeholder Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Manage Users", icon: "👤", color: "from-green-500" },
            { title: "Manage Classes", icon: "📚", color: "from-blue-500" },
            {
              title: "Assign Teachers & Students",
              icon: "🔗",
              color: "from-purple-500",
            },
          ].map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6 border border-slate-200"
            >
              <div
                className={`w-12 h-12 bg-gradient-to-br ${card.color} to-slate-900 rounded-lg flex items-center justify-center text-2xl mb-4`}
              >
                {card.icon}
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {card.title}
              </h3>
              <p className="text-slate-600 text-sm">
                Feature coming soon. Stay tuned!
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
