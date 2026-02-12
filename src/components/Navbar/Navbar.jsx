import { Bell, Search, Menu } from "lucide-react";

export default function Navbar({ setSidebarOpen }) {
  const user = JSON.parse(localStorage.getItem("luminalUser"));
  const userName = user?.email ? user.email.split('@')[0] : "User";
  const userRole = user?.role === "manager" ? "Agency Manager" : "Brand Client";

  return (
    <nav className="w-full bg-white px-6 py-3 flex items-center justify-between shadow-sm border-b border-gray-100">
      <div className="flex items-center gap-4">
        <button onClick={() => setSidebarOpen(true)} className="md:hidden p-2 rounded-xl hover:bg-gray-50">
          <Menu size={22} className="text-gray-700" />
        </button>
        <h2 className="hidden md:block text-sm font-semibold text-gray-800">Overview / Dashboard</h2>
      </div>

      <div className="hidden md:flex items-center bg-gray-50 px-4 py-2 rounded-xl w-96 border border-gray-100">
        <Search size={18} className="text-gray-400" />
        <input type="text" placeholder="Search campaigns..." className="bg-transparent ml-2 w-full text-sm outline-none border-none focus:ring-0" />
      </div>

      <div className="flex items-center gap-4">
       

        <div className="flex items-center gap-3 pl-4 border-l border-gray-100 cursor-pointer">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-gray-900 capitalize leading-none mb-1">{userName}</p>
            <p className="text-[10px] font-medium mt-2 text-blue-500 uppercase tracking-tighter">{userRole}</p>
          </div>
          <img src={`https://ui-avatars.com/api/?name=${userName}&background=2563eb&color=fff`} alt="profile" className="w-10 h-10 rounded-xl object-cover shadow-sm" />
        </div>
      </div>
    </nav>
  );
}