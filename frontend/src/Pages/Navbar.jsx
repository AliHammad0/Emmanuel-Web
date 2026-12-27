
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  User,
  LogOut,
  ChevronDown,
  Heart,
  HandHeart,
  ClipboardList,
  HelpCircle,
  Workflow,
} from "lucide-react";

import logo from "../assets/emmaanual.jpeg";

const links = [
  ["Home", "/"],
  ["About Me", "/about"],
  ["What I Do", "/what-i-do"],
  ["Services", "/services"],
  ["Our Process", "/our-process"],
  ["FAQ", "/faq"],
  ["Blog", "/blog"],
  ["Contact", "/contact"],
  ["Donation", "/donation"],
];

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const loadUser = () => {
      const savedUser =
        localStorage.getItem("auth_user") ||
        localStorage.getItem("user");

      const token =
        localStorage.getItem("auth_token") ||
        localStorage.getItem("token");

      if (token && savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    loadUser();

    window.addEventListener("storage", loadUser);
    window.addEventListener("auth-change", loadUser);

    return () => {
      window.removeEventListener("storage", loadUser);
      window.removeEventListener("auth-change", loadUser);
    };
  }, [location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setProfileOpen(false);
    setMobileOpen(false);

    window.dispatchEvent(new Event("auth-change"));
    navigate("/login");
  };

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const navLinkClass = (path) =>
    `whitespace-nowrap text-sm font-semibold transition-colors duration-200 ${
      isActive(path)
        ? "text-[#1F6FE5]"
        : "text-[#0A3D6F] hover:text-[#1F6FE5]"
    }`;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <img
            src={logo}
            alt="ETechCore Solution"
            className="h-12 w-12 rounded-full object-cover"
          />

          <div className="leading-tight">
            <h2 className="text-lg font-extrabold text-[#0A3D6F]">
              ETechCore
            </h2>
            <p className="text-[10px] font-semibold tracking-wider text-[#1F6FE5]">
              SOLUTION
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-5 xl:flex">
          {links.map(([label, path]) => (
            <Link
              key={path}
              to={path}
              className={navLinkClass(path)}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Desktop Auth */}
        <div className="hidden items-center gap-3 xl:flex">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 rounded-full border border-gray-200 px-3 py-2 text-sm font-semibold text-[#0A3D6F] transition hover:bg-gray-50"
              >
                <User size={17} />
                <span className="max-w-24 truncate">
                  {user.fullName || user.name || "My Account"}
                </span>
                <ChevronDown size={15} />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-12 z-50 w-52 overflow-hidden rounded-xl border border-gray-100 bg-white py-2 shadow-xl">
                  <Link
                    to="/profile"
                    className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#1F6FE5]"
                  >
                    <User size={17} />
                    My Profile
                  </Link>

                  <Link
                    to="/my-donations"
                    className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#1F6FE5]"
                  >
                    <ClipboardList size={17} />
                    My Donations
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={17} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-semibold text-[#0A3D6F] hover:text-[#1F6FE5]"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="rounded-full bg-[#1F6FE5] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0A3D6F]"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg p-2 text-[#0A3D6F] hover:bg-blue-50 xl:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-gray-100 bg-white px-5 py-4 shadow-lg xl:hidden">
          <div className="flex flex-col gap-1">
            {links.map(([label, path]) => (
              <Link
                key={path}
                to={path}
                className={`rounded-lg px-4 py-3 text-sm font-semibold transition ${
                  isActive(path)
                    ? "bg-blue-50 text-[#1F6FE5]"
                    : "text-[#0A3D6F] hover:bg-blue-50 hover:text-[#1F6FE5]"
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="my-4 border-t border-gray-100" />

          {user ? (
            <div className="flex flex-col gap-2">
              <Link
                to="/profile"
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-[#0A3D6F] hover:bg-blue-50"
              >
                <User size={18} />
                My Profile
              </Link>

              <Link
                to="/my-donations"
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-[#0A3D6F] hover:bg-blue-50"
              >
                <ClipboardList size={18} />
                My Donations
              </Link>

              <button
                onClick={handleLogout}
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-semibold text-red-600 hover:bg-red-50"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <Link
                to="/login"
                className="rounded-lg border border-[#0A3D6F] px-4 py-3 text-center text-sm font-semibold text-[#0A3D6F]"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="rounded-lg bg-[#1F6FE5] px-4 py-3 text-center text-sm font-semibold text-white hover:bg-[#0A3D6F]"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
