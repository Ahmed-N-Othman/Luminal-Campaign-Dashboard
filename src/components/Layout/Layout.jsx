import { useState } from "react";
import Sidebar from "../SideBar/Sidebar";
import Navbar from "../Navbar/Navbar";
import { Outlet } from "react-router-dom";

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="flex-1 md:ml-64">
        <Navbar setSidebarOpen={setSidebarOpen} />

        <main className="bg-gray-50 min-h-screen p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
