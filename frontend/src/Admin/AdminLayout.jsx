
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  MessageSquare,
  User,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Heart,
} from "lucide-react";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  let admin = {};

  try {
    admin = JSON.parse(localStorage.getItem("adminUser") || "{}");
  } catch {
    admin = {};
  }

  const menuItems = [
    {
      title: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "All Blogs",
      path: "/admin/blogs",
      icon: FileText,
    },
    {
      title: "Add New Blog",
      path: "/admin/blogs/create",
      icon: PlusCircle,
    },
    {
      title: "Donations",
      path: "/admin/donations",
      icon: Heart,
    },
    {
      title: "Contact Messages",
      path: "/admin/contacts",
      icon: MessageSquare,
    },
    {
      title: "Profile",
      path: "/admin/profile",
      icon: User,
    },
    {
      title: "Settings",
      path: "/admin/settings",
      icon: Settings,
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");

    navigate("/admin/login", { replace: true });
  };

  const handleNavigation = () => {
    setSidebarOpen(false);
  };

  return (
    <div
      className="min-h-screen bg-[#F5F7FA] font-[Arial,sans-serif]"
      style={{ fontFamily: "Arial, sans-serif" }}
    >
      {/* Mobile Header */}
      <header className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between bg-[#071F38] px-5 shadow lg:hidden">
        <div className="text-lg font-bold text-white">
          ETechCore{" "}
          <span className="text-[#C9A45C]">Admin</span>
        </div>

        <button
          type="button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle sidebar"
          className="rounded-lg p-2 text-white transition hover:bg-white/10"
        >
          {sidebarOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </header>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-72 flex-col bg-[#071F38] text-white transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="flex h-20 items-center border-b border-white/10 px-6">
          <div>
            <h1 className="text-xl font-bold">
              ETechCore{" "}
              <span className="text-[#C9A45C]">Solution</span>
            </h1>

            <p className="mt-1 text-xs text-gray-400">
              Administration Panel
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-7">
          <p className="mb-4 px-3 text-xs font-bold uppercase tracking-widest text-gray-500">
            Main Menu
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end
                  onClick={handleNavigation}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-[#C9A45C] text-[#071F38] shadow-md"
                        : "text-gray-300 hover:bg-white/10 hover:text-white"
                    }`
                  }
                >
                  <Icon size={19} />
                  {item.title}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Bottom */}
        <div className="border-t border-white/10 p-4">
          {/* View Website */}
          <a
            href="/"
            onClick={handleNavigation}
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-300 transition hover:bg-white/10 hover:text-[#C9A45C]"
          >
            <ExternalLink size={18} />
            View Website
          </a>

          {/* Logout */}
          <button
            type="button"
            onClick={handleLogout}
            className="mt-1 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-300 transition hover:bg-red-500/10 hover:text-red-200"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-h-screen pt-16 lg:ml-72 lg:pt-0">
        {/* Desktop Header */}
        <header className="hidden h-20 items-center justify-between border-b border-gray-100 bg-white px-8 lg:flex">
          <div>
            <p className="text-sm text-gray-400">
              ETechCore Solution
            </p>

            <p className="font-semibold text-[#071F38]">
              Admin Dashboard
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F8F3E9] font-bold text-[#0A3D6F]">
              {admin.name?.charAt(0)?.toUpperCase() || "A"}
            </div>

            <div>
              <p className="text-sm font-semibold text-[#071F38]">
                {admin.name || "Administrator"}
              </p>

              <p className="text-xs text-gray-400">
                Admin
              </p>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-5 sm:p-7 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
