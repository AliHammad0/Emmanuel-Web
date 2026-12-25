
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "https://emmanuel-web-backend.vercel.app"
).replace(/\/$/, "");

const AUTH_URL = `${API_URL}/api/auth`;

export default function Signup() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const saveAuthData = (data) => {
    if (!data?.token || !data?.user) {
      throw new Error("Authentication data missing from server");
    }

    localStorage.setItem("auth_token", data.token);
    localStorage.setItem("auth_user", JSON.stringify(data.user));

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    window.dispatchEvent(new Event("auth-change"));
  };

  const redirectUser = (data) => {
    const role = data?.user?.role;

    if (role === "admin") {
      navigate("/admin/dashboard", { replace: true });
    } else {
      navigate("/profile", { replace: true });
    }
  };

  const handleAuthSuccess = (data, message) => {
    saveAuthData(data);
    setSuccess(message);
    redirectUser(data);
  };

  // Normal Signup
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (loading) return;

    try {
      setLoading(true);

      const response = await fetch(`${AUTH_URL}/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim().toLowerCase(),
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Signup failed");
      }

      handleAuthSuccess(data, "Account created successfully!");
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // Google Signup / Login
  const handleGoogleSuccess = async (credentialResponse) => {
    setError("");
    setSuccess("");

    if (loading) return;

    try {
      setLoading(true);

      if (!credentialResponse?.credential) {
        throw new Error("Google authentication failed");
      }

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
        throw new Error(data.message || "Google signup failed");
      }

      handleAuthSuccess(
        data,
        "Google account connected successfully!"
      );
    } catch (err) {
      setError(err.message || "Google signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-[#071F38] px-4 py-12"
      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
    >
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#071F38]">
            Create Account
          </h1>

          <p className="text-gray-500 mt-2">
            Join ETechCore Solution today
          </p>
        </div>

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-5 text-sm">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-5 text-sm">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Full Name
            </label>

            <div className="flex items-center border rounded-lg px-3 focus-within:border-[#C9A45C]">
              <User size={19} className="text-gray-400" />

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full p-3 outline-none"
                minLength={2}
                maxLength={50}
                required
                disabled={loading}
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Email Address
            </label>

            <div className="flex items-center border rounded-lg px-3 focus-within:border-[#C9A45C]">
              <Mail size={19} className="text-gray-400" />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full p-3 outline-none"
                required
                disabled={loading}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Password
            </label>

            <div className="flex items-center border rounded-lg px-3 focus-within:border-[#C9A45C]">
              <Lock size={19} className="text-gray-400" />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create password"
                className="w-full p-3 outline-none"
                minLength={6}
                required
                disabled={loading}
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="text-gray-500"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          {/* Terms */}
          <label className="flex items-start gap-2 text-sm text-gray-600">
            <input
              type="checkbox"
              required
              className="mt-1"
              disabled={loading}
            />
            <span>I agree to the Terms and Conditions.</span>
          </label>

          {/* Signup Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#C9A45C] hover:bg-[#B58B54] disabled:opacity-60 text-[#071F38] font-bold py-3 rounded-lg transition"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        {/* OR */}
        <div className="flex items-center gap-3 my-6">
          <div className="h-px bg-gray-200 flex-1"></div>
          <span className="text-gray-400 text-sm">OR</span>
          <div className="h-px bg-gray-200 flex-1"></div>
        </div>

        {/* Google Signup */}
        <div className="flex justify-center">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => setError("Google signup failed. Try again.")}
            text="signup_with"
            shape="rectangular"
            theme="outline"
            size="large"
            width="320"
          />
        </div>

        <p className="text-center text-gray-600 mt-7 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-[#B58B54] font-bold">
            Login
          </Link>
        </p>

        <Link
          to="/"
          className="block text-center text-sm text-gray-500 mt-5 hover:text-[#B58B54]"
        >
          ← Back to Home
        </Link>

      </div>
    </div>
  );
}
