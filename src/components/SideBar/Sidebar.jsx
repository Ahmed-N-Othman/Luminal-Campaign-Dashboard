import { LayoutDashboard, Megaphone, Users, LogOut, X, BarChart3, Settings as SettingsIcon } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

const menu = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Campaigns", icon: Megaphone, path: "/dashboard/campaigns" },
  { name: "Influencers", icon: Users, path: "/dashboard/influencers" },
  { name: "Reports", icon: BarChart3, path: "/dashboard/reports" },
  { name: "Settings", icon: SettingsIcon, path: "/dashboard/settings" },
];

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const navigate = useNavigate();
  
  const user = JSON.parse(localStorage.getItem("luminalUser"));
  const isManager = user?.role === "manager";

  const filteredMenu = isManager ? menu : menu.filter(item => item.name !== "Settings");

  function Logout() {
    localStorage.removeItem("luminalUser");
    navigate("/login");
  }

  return (
    <>
      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/40 z-40 md:hidden" />
      )}

      <aside className={`fixed top-0 left-0 z-50 h-screen w-64 bg-white shadow-sm transform transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-gray-50">
          <h1 className="text-xl font-bold text-blue-600 tracking-tight">Luminal</h1>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden text-gray-500">
            <X />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          {filteredMenu.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              end
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${isActive ? "bg-blue-50 text-blue-600" : "text-gray-500 hover:bg-gray-50"}`}
            >
              <item.icon size={18} />
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-6 w-full px-6">
          <div className="mb-4 p-3 bg-gray-50 rounded-xl">
             <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Active Role</p>
             <p className="text-xs font-semibold text-gray-700 capitalize">{user?.role || "Guest"}</p>
          </div>
          <button onClick={Logout} className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 transition-colors">
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}