
import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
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
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  const checkUser = () => {
    const token =
      localStorage.getItem("auth_token") ||
      localStorage.getItem("token");

    try {
      const savedUser = JSON.parse(
        localStorage.getItem("auth_user") ||
          localStorage.getItem("user") ||
          "null"
      );

      if (token && savedUser) {
        setUser(savedUser);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    }
  };

  useEffect(() => {
    checkUser();

    const handleAuthChange = () => checkUser();

    window.addEventListener("storage", handleAuthChange);
    window.addEventListener("auth-change", handleAuthChange);

    return () => {
      window.removeEventListener("storage", handleAuthChange);
      window.removeEventListener("auth-change", handleAuthChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setOpen(false);

    window.dispatchEvent(new Event("auth-change"));

    navigate("/login", { replace: true });
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors duration-200 ${
      isActive
        ? "text-[#C9A45C]"
        : "text-[#0A3D6F] hover:text-[#C9A45C]"
    }`;

  return (
    <header
      className="sticky top-0 z-50 bg-white shadow-md"
      style={{ fontFamily: "Arial, sans-serif" }}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">

        {/* Logo */}
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center"
        >
          <img
            src={logo}
            alt="ETechCore Solution Logo"
            className="h-14 w-auto max-w-[190px] object-contain md:h-16"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-5 lg:flex xl:gap-6">
          {links.map(([name, path]) =>
            path === "/donation" ? (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  `group relative flex items-center gap-2 overflow-hidden rounded-full border-2 border-[#C9A45C] px-4 py-2.5 text-sm font-extrabold shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                    isActive
                      ? "bg-[#0A3D6F] text-white"
                      : "bg-[#C9A45C] text-[#071F38] hover:bg-[#0A3D6F] hover:text-white"
                  }`
                }
              >
                <Heart
                  size={17}
                  className="fill-current transition-transform duration-300 group-hover:scale-125"
                />
                <span>Donate Now</span>
                <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-700 group-hover:translate-x-full" />
              </NavLink>
            ) : (
              <NavLink
                key={path}
                to={path}
                className={navLinkClass}
              >
                {name}
              </NavLink>
            )
          )}
        </div>

        {/* Desktop Authentication */}
        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <>
              <Link
                to="/my-donations"
                className="flex items-center gap-2 rounded-lg border border-[#C9A45C] bg-[#F8F3E9] px-3 py-2.5 text-sm font-semibold text-[#0A3D6F] transition hover:bg-[#C9A45C]"
              >
                <ClipboardList size={18} />
                My Donations
              </Link>

              <Link
                to="/profile"
                className="flex items-center gap-2 rounded-lg border border-[#0A3D6F] px-3 py-2.5 text-sm font-semibold text-[#0A3D6F] transition hover:bg-[#0A3D6F] hover:text-white"
              >
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt="Profile"
                    className="h-7 w-7 rounded-full object-cover"
                  />
                ) : (
                  <User size={18} />
                )}

                <span className="max-w-[110px] truncate">
                  {user.name || "My Profile"}
                </span>

                <ChevronDown size={15} />
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100"
              >
                <LogOut size={17} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg border border-[#0A3D6F] px-5 py-2.5 text-sm font-semibold text-[#0A3D6F] transition hover:bg-[#0A3D6F] hover:text-white"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="rounded-lg bg-[#0A3D6F] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#C9A45C] hover:text-[#071F38]"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-[#0A3D6F] transition hover:bg-gray-100 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {open && (
        <div className="max-h-[80vh] space-y-5 overflow-y-auto border-t border-gray-100 bg-white px-6 py-5 shadow-lg lg:hidden">

          {/* Website Links */}
          {links.map(([name, path]) =>
            path === "/donation" ? (
              <NavLink
                key={path}
                to={path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-center gap-3 rounded-xl border-2 border-[#C9A45C] px-5 py-3.5 font-extrabold shadow-md transition-all duration-300 ${
                    isActive
                      ? "bg-[#0A3D6F] text-white"
                      : "bg-[#C9A45C] text-[#071F38] hover:bg-[#0A3D6F] hover:text-white"
                  }`
                }
              >
                <HandHeart size={22} />
                <span>Donate Now</span>
                <Heart size={17} className="fill-current" />
              </NavLink>
            ) : (
              <NavLink
                key={path}
                to={path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2 font-semibold transition-colors ${
                    isActive
                      ? "text-[#C9A45C]"
                      : "text-[#0A3D6F] hover:text-[#C9A45C]"
                  }`
                }
              >
                {path === "/faq" && <HelpCircle size={17} />}
                {path === "/our-process" && <Workflow size={17} />}
                {name}
              </NavLink>
            )
          )}

          {/* Mobile Authentication */}
          <div className="flex flex-col gap-3 border-t border-gray-100 pt-5">
            {user ? (
              <>
                <Link
                  to="/my-donations"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-lg border border-[#C9A45C] bg-[#F8F3E9] py-3 font-semibold text-[#0A3D6F] transition hover:bg-[#C9A45C]"
                >
                  <ClipboardList size={19} />
                  My Donations
                </Link>

                <Link
                  to="/profile"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-lg border border-[#0A3D6F] py-3 font-semibold text-[#0A3D6F] transition hover:bg-[#0A3D6F] hover:text-white"
                >
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt="Profile"
                      className="h-6 w-6 rounded-full object-cover"
                    />
                  ) : (
                    <User size={18} />
                  )}

                  {user.name || "My Profile"}
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 rounded-lg bg-red-50 py-3 font-semibold text-red-600 transition hover:bg-red-100"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="rounded-lg border border-[#0A3D6F] py-3 text-center font-semibold text-[#0A3D6F] transition hover:bg-[#0A3D6F] hover:text-white"
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  onClick={() => setOpen(false)}
                  className="rounded-lg bg-[#0A3D6F] py-3 text-center font-semibold text-white transition hover:bg-[#C9A45C] hover:text-[#071F38]"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
