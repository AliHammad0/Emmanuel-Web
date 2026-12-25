
import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  Mail,
  LockKeyhole,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "https://emmanuel-web-backend.vercel.app"
).replace(/\/$/, "");

const AUTH_URL = `${API_URL}/api/auth`;

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${AUTH_URL}/forgot-password`,
        { email: email.trim().toLowerCase() }
      );

      setSuccess(
        response.data.message ||
          "If your email is registered, a password reset link has been sent."
      );

      setEmail("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to send reset link. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A3D6F] text-white">
              <LockKeyhole size={25} />
            </div>
            <span className="text-2xl font-bold text-[#071F38]">
              ETechCore
              <span className="text-[#C9A45C]"> Solution</span>
            </span>
          </Link>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xl sm:p-9">
          <Link
            to="/login"
            className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#0A3D6F]"
          >
            <ArrowLeft size={17} />
            Back to Login
          </Link>

          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#0A3D6F]">
            <Mail size={27} />
          </div>

          <h1 className="text-3xl font-bold text-[#071F38]">
            Forgot Password?
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Enter your registered email address. We will send you a link to
            reset your password.
          </p>

          {error && (
            <div className="mt-6 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              <AlertCircle size={19} className="shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {success && (
            <div className="mt-6 flex gap-3 rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700">
              <CheckCircle size={19} className="shrink-0" />
              <p>{success}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email Address
              </label>

              <div className="flex items-center rounded-xl border border-slate-200 bg-white px-4 transition focus-within:border-[#0A3D6F] focus-within:ring-2 focus-within:ring-blue-100">
                <Mail size={19} className="text-slate-400" />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  disabled={loading}
                  className="w-full bg-transparent px-3 py-4 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0A3D6F] px-5 py-4 font-semibold text-white transition hover:bg-[#071F38] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={19} className="animate-spin" />
                  Sending...
                </>
              ) : (
                "Send Reset Link"
              )}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-slate-500">
            Remember your password?{" "}
            <Link
              to="/login"
              className="font-semibold text-[#0A3D6F] hover:text-[#C9A45C]"
            >
              Login
            </Link>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} ETechCore Solution. All rights reserved.
        </p>
      </div>
    </div>
  );
}
