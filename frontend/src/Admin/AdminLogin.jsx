
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";

import {
  LockKeyhole,
  Mail,
  ArrowRight,
  Eye,
  EyeOff,
} from "lucide-react";

import adminApi from "./adminApi";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");

  // Save Admin Session
  const saveAdminSession = (data) => {
    const token = data?.token;
    const user = data?.user;

    if (!token || !user) {
      throw new Error("Invalid login response.");
    }

    if (user.role !== "admin") {
      throw new Error("You do not have admin access.");
    }

    localStorage.setItem("adminToken", token);
    localStorage.setItem("adminUser", JSON.stringify(user));

    window.dispatchEvent(new Event("auth-change"));

    navigate("/admin/dashboard", { replace: true });
  };

  // Normal Admin Login
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading || googleLoading) return;

    setError("");
    setLoading(true);

    try {
      const data = await adminApi("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email: form.email.trim().toLowerCase(),
          password: form.password,
        }),
      });

      saveAdminSession(data);
    } catch (err) {
      setError(err.message || "Login failed.");

      localStorage.removeItem("adminToken");
      localStorage.removeItem("adminUser");
    } finally {
      setLoading(false);
    }
  };

  // Google Admin Login
  const handleGoogleSuccess = async (credentialResponse) => {
    if (loading || googleLoading) return;

    if (!credentialResponse?.credential) {
      setError("Google authentication failed. Please try again.");
      return;
    }

    setError("");
    setGoogleLoading(true);

    try {
      const data = await adminApi("/api/auth/google", {
        method: "POST",
        body: JSON.stringify({
          credential: credentialResponse.credential,
        }),
      });

      saveAdminSession(data);
    } catch (err) {
      setError(err.message || "Google login failed.");

      localStorage.removeItem("adminToken");
      localStorage.removeItem("adminUser");
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-[#071F38] flex items-center justify-center px-4 py-10"
      style={{ fontFamily: "Arial, sans-serif" }}
    >
      <div className="w-full max-w-md">

        {/* HEADER */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-[#C9A45C] rounded-2xl flex items-center justify-center mx-auto mb-5">
            <LockKeyhole size={30} className="text-[#071F38]" />
          </div>

          <h1 className="text-3xl font-bold text-white">
            Admin Login
          </h1>

          <p className="text-gray-400 mt-2">
            ETechCore Solution Management Panel
          </p>
        </div>

        {/* LOGIN CARD */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl p-7 sm:p-9 shadow-2xl"
        >
          <h2 className="text-2xl font-bold text-[#071F38]">
            Welcome Back
          </h2>

          <p className="text-gray-500 text-sm mt-2 mb-7">
            Login to manage your website.
          </p>

          {/* ERROR */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg p-3 mb-5">
              {error}
            </div>
          )}

          {/* EMAIL */}
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Email Address
          </label>

          <div className="relative mb-5">
            <Mail
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="email"
              required
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              placeholder="Enter admin email"
              autoComplete="email"
              disabled={loading || googleLoading}
              className="w-full border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 outline-none focus:border-[#C9A45C] transition disabled:bg-gray-50"
            />
          </div>

          {/* PASSWORD */}
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Password
          </label>

          <div className="relative mb-7">
            <LockKeyhole
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type={showPassword ? "text" : "password"}
              required
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              placeholder="Enter your password"
              autoComplete="current-password"
              disabled={loading || googleLoading}
              className="w-full border border-gray-200 rounded-xl py-3.5 pl-12 pr-12 outline-none focus:border-[#C9A45C] transition disabled:bg-gray-50"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0A3D6F] transition"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}
            </button>
          </div>

          {/* NORMAL LOGIN */}
          <button
            type="submit"
            disabled={loading || googleLoading}
            className="w-full bg-[#0A3D6F] hover:bg-[#071F38] text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2 transition disabled:opacity-60"
          >
            {loading ? "Please wait..." : "Login to Dashboard"}

            {!loading && <ArrowRight size={19} />}
          </button>

          {/* DIVIDER */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-gray-200" />

            <span className="text-xs font-semibold text-gray-400">
              OR CONTINUE WITH
            </span>

            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* GOOGLE LOGIN */}
          <div className="flex justify-center">
            {googleLoading ? (
              <div className="w-full flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-3 text-gray-500">
                <span className="animate-spin rounded-full h-5 w-5 border-2 border-gray-300 border-t-[#0A3D6F]" />
                Signing in with Google...
              </div>
            ) : (
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => {
                  setError("Google login failed. Please try again.");
                }}
                text="continue_with"
                shape="rectangular"
                theme="outline"
                size="large"
                width="320"
              />
            )}
          </div>

          {/* FOOTER */}
          <p className="text-center text-xs text-gray-400 mt-7">
            © {new Date().getFullYear()} ETechCore Solution
          </p>
        </form>
      </div>
    </div>
  );
}
