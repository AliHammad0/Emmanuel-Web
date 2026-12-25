
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  ShieldCheck,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "https://emmanuel-web-backend.vercel.app"
).replace(/\/$/, "");

const AUTH_URL = `${API_URL}/api/auth`;

export default function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Save Login Data
  const saveLogin = (data, message) => {
    const token = data?.token;
    const user = data?.user;

    if (!data?.success || !token || !user) {
      throw new Error(
        data?.message || "Login response mein token ya user nahi mila."
      );
    }

    try {
      localStorage.setItem("auth_token", token);
      localStorage.setItem("auth_user", JSON.stringify(user));

      // Compatibility with existing app
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      if (
        localStorage.getItem("auth_token") !== token ||
        !localStorage.getItem("auth_user")
      ) {
        throw new Error("Login data save nahi ho saka.");
      }

      window.dispatchEvent(new Event("auth-change"));
    } catch (storageError) {
      console.error("LOCAL STORAGE ERROR:", storageError);
      throw new Error("Browser mein login data save nahi ho saka.");
    }

    setSuccess(message);

    const destination =
      user.role === "admin" ? "/admin/dashboard" : "/profile";

    navigate(destination, { replace: true });
  };

  // Normal Login
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await fetch(`${AUTH_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email.trim().toLowerCase(),
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Login failed.");
      }

      saveLogin(data, "Login successful!");
    } catch (err) {
      console.error("LOGIN ERROR:", err);

      setError(
        err.message || "Unable to login. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Google Login
  const handleGoogleSuccess = async (credentialResponse) => {
    if (loading) return;

    setError("");
    setSuccess("");

    if (!credentialResponse?.credential) {
      setError("Google authentication failed. Please try again.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${AUTH_URL}/google`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          credential: credentialResponse.credential,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Google login failed.");
      }

      saveLogin(data, "Google login successful!");
    } catch (err) {
      console.error("GOOGLE LOGIN ERROR:", err);

      setError(
        err.message || "Google login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#071F38] via-[#0A3D6F] to-[#071F38] px-4 py-10"
      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
    >
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 sm:p-8">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-[#0A3D6F] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Lock size={28} className="text-[#C9A45C]" />
          </div>

          <h1 className="text-3xl font-bold text-[#071F38]">
            Welcome Back
          </h1>

          <p className="text-gray-500 mt-2 text-sm">
            Login to your account and continue
          </p>
        </div>

        {/* Error */}
        {error && (
          <div
            role="alert"
            className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg mb-5 text-sm"
          >
            {error}
          </div>
        )}

        {/* Success */}
        {success && (
          <div
            role="status"
            className="bg-green-50 border border-green-200 text-green-700 p-3 rounded-lg mb-5 text-sm"
          >
            {success}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-[#071F38]">
              Email Address
            </label>

            <div className="flex items-center border border-gray-300 rounded-xl px-3 focus-within:border-[#C9A45C] focus-within:ring-2 focus-within:ring-yellow-100 transition">
              <Mail size={19} className="text-gray-400 shrink-0" />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full p-3 outline-none bg-transparent text-gray-800"
                autoComplete="email"
                required
                disabled={loading}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-[#071F38]">
              Password
            </label>

            <div className="flex items-center border border-gray-300 rounded-xl px-3 focus-within:border-[#C9A45C] focus-within:ring-2 focus-within:ring-yellow-100 transition">
              <Lock size={19} className="text-gray-400 shrink-0" />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="w-full p-3 outline-none bg-transparent text-gray-800"
                autoComplete="current-password"
                required
                disabled={loading}
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="text-gray-500 hover:text-[#C9A45C] shrink-0"
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>
          </div>

          {/* Remember & Forgot Password */}
          <div className="flex justify-between items-center text-sm gap-3">
            <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                className="accent-[#C9A45C] w-4 h-4"
              />
              Remember me
            </label>

            <Link
              to="/forgot-password"
              className="text-[#B58B54] font-semibold hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#C9A45C] hover:bg-[#B58B54] disabled:opacity-60 disabled:cursor-not-allowed text-[#071F38] font-bold py-3.5 rounded-xl transition flex items-center justify-center gap-2 shadow-md"
          >
            {loading ? (
              <>
                <Loader2 size={19} className="animate-spin" />
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </button>
        </form>

        {/* OR Divider */}
        <div className="flex items-center gap-3 my-7">
          <div className="h-px bg-gray-200 flex-1" />

          <span className="text-gray-400 text-xs font-semibold">
            OR CONTINUE WITH
          </span>

          <div className="h-px bg-gray-200 flex-1" />
        </div>

        {/* Google Login */}
        <div className="w-full flex justify-center">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => {
              setError("Google login failed. Please try again.");
            }}
            text="continue_with"
            theme="outline"
            shape="rectangular"
            size="large"
            width="100%"
            useOneTap={false}
          />
        </div>

        {/* Security Note */}
        <div className="flex items-center justify-center gap-2 mt-5 text-xs text-gray-400">
          <ShieldCheck size={15} />
          Your account is protected and secure
        </div>

        {/* Signup Link */}
        <p className="text-center text-gray-600 mt-7 text-sm">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-[#B58B54] font-bold hover:underline"
          >
            Sign Up
          </Link>
        </p>

        {/* Home */}
        <Link
          to="/"
          className="block text-center text-sm text-gray-500 mt-5 hover:text-[#B58B54] transition"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
