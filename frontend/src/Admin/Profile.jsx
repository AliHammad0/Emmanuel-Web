
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  ShieldCheck,
  CalendarDays,
  ArrowLeft,
  LogOut,
  Settings,
} from "lucide-react";

const AdminProfile = () => {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    const savedAdmin = localStorage.getItem("adminUser");

    if (savedAdmin) {
      try {
        setAdmin(JSON.parse(savedAdmin));
      } catch {
        localStorage.removeItem("adminUser");
        navigate("/admin/login", { replace: true });
      }
    } else {
      navigate("/admin/login", { replace: true });
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    navigate("/admin/login", { replace: true });
  };

  if (!admin) return null;

  const adminName = admin.name || "Admin";
  const initial = adminName.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              to="/admin/dashboard"
              className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-700"
            >
              <ArrowLeft size={17} />
              Back to Dashboard
            </Link>

            <h1 className="text-3xl font-bold text-slate-900">
              Admin Profile
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              View your administrator account information.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>

        {/* Profile Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Top Banner */}
          <div className="h-36 bg-gradient-to-r from-[#071F38] to-[#0A3D6F]" />

          <div className="px-6 pb-8 sm:px-10">

            {/* Avatar */}
            <div className="-mt-16 mb-6 flex flex-wrap items-end justify-between gap-4">
              <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-[#0A3D6F] text-5xl font-bold text-white shadow-md">
                {admin.avatar ? (
                  <img
                    src={admin.avatar}
                    alt={adminName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  initial
                )}
              </div>

              <span className="mb-2 flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                Administrator
              </span>
            </div>

            {/* Name */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900">
                {adminName}
              </h2>

              <p className="mt-1 text-slate-500">
                {admin.email || "Email not available"}
              </p>
            </div>

            <div className="mb-6 border-t border-slate-100" />

            {/* Information */}
            <h3 className="mb-5 text-lg font-bold text-slate-900">
              Account Information
            </h3>

            <div className="grid gap-5 sm:grid-cols-2">

              <div className="rounded-xl border border-slate-200 p-5">
                <div className="mb-3 flex items-center gap-2 text-[#0A3D6F]">
                  <UserRound size={19} />
                  <span className="text-sm font-semibold">
                    Full Name
                  </span>
                </div>
                <p className="font-medium text-slate-800">
                  {admin.name || "Not provided"}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 p-5">
                <div className="mb-3 flex items-center gap-2 text-[#0A3D6F]">
                  <Mail size={19} />
                  <span className="text-sm font-semibold">
                    Email Address
                  </span>
                </div>
                <p className="break-all font-medium text-slate-800">
                  {admin.email || "Not provided"}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 p-5">
                <div className="mb-3 flex items-center gap-2 text-[#0A3D6F]">
                  <ShieldCheck size={19} />
                  <span className="text-sm font-semibold">
                    Account Role
                  </span>
                </div>
                <p className="font-medium capitalize text-slate-800">
                  {admin.role || "Admin"}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 p-5">
                <div className="mb-3 flex items-center gap-2 text-[#0A3D6F]">
                  <CalendarDays size={19} />
                  <span className="text-sm font-semibold">
                    Account Created
                  </span>
                </div>
                <p className="font-medium text-slate-800">
                  {admin.createdAt
                    ? new Date(admin.createdAt).toLocaleDateString()
                    : "Not available"}
                </p>
              </div>

            </div>

            {/* Footer */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-slate-50 p-5">
              <div>
                <h4 className="font-semibold text-slate-800">
                  Account Settings
                </h4>
                <p className="mt-1 text-sm text-slate-500">
                  Manage your administrator account.
                </p>
              </div>

              <Link
                to="/admin/settings"
                className="flex items-center gap-2 rounded-lg bg-[#0A3D6F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#071F38]"
              >
                <Settings size={17} />
                Settings
              </Link>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
