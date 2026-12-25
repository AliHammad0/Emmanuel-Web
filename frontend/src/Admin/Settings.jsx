
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  UserRound,
  LockKeyhole,
  Bell,
  ShieldCheck,
  Save,
  LogOut,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "https://emmanuel-web-backend.vercel.app"
).replace(/\/$/, "");

const AdminSettings = () => {
  const navigate = useNavigate();

  const [admin, setAdmin] = useState(null);
  const [activeTab, setActiveTab] = useState("profile");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [showPassword, setShowPassword] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const [profile, setProfile] = useState({
    name: "",
    email: "",
  });

  const [password, setPassword] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem("adminNotifications");

      return saved
        ? JSON.parse(saved)
        : {
            emailNotifications: true,
            newUserAlerts: true,
            contactAlerts: true,
          };
    } catch {
      return {
        emailNotifications: true,
        newUserAlerts: true,
        contactAlerts: true,
      };
    }
  });

  useEffect(() => {
    const savedAdmin = localStorage.getItem("adminUser");
    const token = localStorage.getItem("adminToken");

    if (!savedAdmin || !token) {
      navigate("/admin/login", { replace: true });
      return;
    }

    try {
      const parsedAdmin = JSON.parse(savedAdmin);

      setAdmin(parsedAdmin);

      setProfile({
        name: parsedAdmin.name || "",
        email: parsedAdmin.email || "",
      });
    } catch {
      localStorage.removeItem("adminUser");
      localStorage.removeItem("adminToken");
      navigate("/admin/login", { replace: true });
    }
  }, [navigate]);

  const showMessage = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);

    setTimeout(() => {
      setMessage("");
    }, 4000);
  };

  // Update Profile
  const handleProfileSave = (e) => {
    e.preventDefault();

    if (profile.name.trim().length < 2) {
      showMessage("Name must contain at least 2 characters.", "error");
      return;
    }

    const updatedAdmin = {
      ...admin,
      name: profile.name.trim(),
    };

    localStorage.setItem("adminUser", JSON.stringify(updatedAdmin));

    setAdmin(updatedAdmin);

    showMessage("Profile name updated on this device.");
  };

  // Change Password API
  const handlePasswordChange = async (e) => {
    e.preventDefault();

    if (
      !password.currentPassword ||
      !password.newPassword ||
      !password.confirmPassword
    ) {
      showMessage("Please fill in all password fields.", "error");
      return;
    }

    if (password.newPassword.length < 6) {
      showMessage("New password must be at least 6 characters.", "error");
      return;
    }

    if (password.newPassword !== password.confirmPassword) {
      showMessage("New passwords do not match.", "error");
      return;
    }

    if (password.currentPassword === password.newPassword) {
      showMessage("New password must be different.", "error");
      return;
    }

    const token = localStorage.getItem("adminToken");

    if (!token) {
      showMessage("Admin session expired. Please login again.", "error");
      navigate("/admin/login", { replace: true });
      return;
    }

    try {
      setSavingPassword(true);
      setMessage("");

      const response = await fetch(
        `${API_URL}/api/auth/change-password`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(password),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Password change failed.");
      }

      showMessage(
        data.message || "Password changed successfully!",
        "success"
      );

      setPassword({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error) {
      showMessage(error.message || "Something went wrong.", "error");
    } finally {
      setSavingPassword(false);
    }
  };

  // Save Notification Preferences
  const handleNotificationSave = () => {
    try {
      localStorage.setItem(
        "adminNotifications",
        JSON.stringify(notifications)
      );

      showMessage("Notification preferences saved on this device.");
    } catch {
      showMessage("Unable to save notification preferences.", "error");
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");

    navigate("/admin/login", { replace: true });
  };

  if (!admin) return null;

  const tabs = [
    { id: "profile", label: "Profile Settings", icon: UserRound },
    { id: "password", label: "Change Password", icon: LockKeyhole },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: ShieldCheck },
  ];

  return (
    <div
      className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10"
      style={{ fontFamily: "Arial, sans-serif" }}
    >
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              to="/admin/dashboard"
              className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#0A3D6F]"
            >
              <ArrowLeft size={17} />
              Back to Dashboard
            </Link>

            <h1 className="text-3xl font-bold text-slate-900">
              Admin Settings
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage your account and preferences.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>

        {/* Message */}
        {message && (
          <div
            className={`mb-6 flex items-center gap-2 rounded-xl border p-4 text-sm font-medium ${
              messageType === "success"
                ? "border-green-200 bg-green-50 text-green-700"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {messageType === "success" ? (
              <CheckCircle size={18} />
            ) : (
              <AlertCircle size={18} />
            )}
            {message}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">

          {/* Sidebar */}
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-5 border-b border-slate-100 px-3 pb-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A3D6F] text-xl font-bold text-white">
                  {(admin.name || "A").charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0">
                  <h3 className="truncate font-bold text-slate-800">
                    {admin.name || "Admin"}
                  </h3>
                  <p className="truncate text-xs text-slate-500">
                    Administrator
                  </p>
                </div>
              </div>
            </div>

            <nav className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;

                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setMessage("");
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                      activeTab === tab.id
                        ? "bg-[#0A3D6F] text-white"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <Icon size={18} />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main Content */}
          <main className="min-w-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

            {/* Profile Settings */}
            {activeTab === "profile" && (
              <section>
                <h2 className="text-xl font-bold text-slate-900">
                  Profile Settings
                </h2>

                <p className="mb-7 mt-1 text-sm text-slate-500">
                  Update your administrator account information.
                </p>

                <form
                  onSubmit={handleProfileSave}
                  className="max-w-xl space-y-5"
                >
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Full Name
                    </label>

                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          name: e.target.value,
                        })
                      }
                      required
                      minLength={2}
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-[#0A3D6F] focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Email Address
                    </label>

                    <input
                      type="email"
                      value={profile.email}
                      readOnly
                      className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-500 outline-none"
                    />

                    <p className="mt-1 text-xs text-slate-400">
                      Email cannot be changed here.
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="flex items-center gap-2 rounded-xl bg-[#0A3D6F] px-6 py-3 font-semibold text-white transition hover:bg-[#071F38]"
                  >
                    <Save size={17} />
                    Save Changes
                  </button>
                </form>
              </section>
            )}

            {/* Change Password */}
            {activeTab === "password" && (
              <section>
                <h2 className="text-xl font-bold text-slate-900">
                  Change Password
                </h2>

                <p className="mb-7 mt-1 text-sm text-slate-500">
                  Update your administrator login password.
                </p>

                <form
                  onSubmit={handlePasswordChange}
                  className="max-w-xl space-y-5"
                >
                  {[
                    {
                      key: "currentPassword",
                      label: "Current Password",
                    },
                    {
                      key: "newPassword",
                      label: "New Password",
                    },
                    {
                      key: "confirmPassword",
                      label: "Confirm New Password",
                    },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        {field.label}
                      </label>

                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          value={password[field.key]}
                          onChange={(e) =>
                            setPassword({
                              ...password,
                              [field.key]: e.target.value,
                            })
                          }
                          required
                          minLength={
                            field.key !== "currentPassword" ? 6 : undefined
                          }
                          className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-12 outline-none focus:border-[#0A3D6F] focus:ring-2 focus:ring-blue-100"
                        />

                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                          aria-label="Toggle password visibility"
                        >
                          {showPassword ? (
                            <EyeOff size={19} />
                          ) : (
                            <Eye size={19} />
                          )}
                        </button>
                      </div>
                    </div>
                  ))}

                  <button
                    type="submit"
                    disabled={savingPassword}
                    className="flex items-center gap-2 rounded-xl bg-[#0A3D6F] px-6 py-3 font-semibold text-white transition hover:bg-[#071F38] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {savingPassword ? (
                      <>
                        <Loader2 size={17} className="animate-spin" />
                        Updating...
                      </>
                    ) : (
                      <>
                        <LockKeyhole size={17} />
                        Update Password
                      </>
                    )}
                  </button>
                </form>
              </section>
            )}

            {/* Notifications */}
            {activeTab === "notifications" && (
              <section>
                <h2 className="text-xl font-bold text-slate-900">
                  Notification Preferences
                </h2>

                <p className="mb-7 mt-1 text-sm text-slate-500">
                  Choose which alerts you want to receive.
                </p>

                <div className="max-w-xl space-y-5">
                  {[
                    {
                      key: "emailNotifications",
                      title: "Email Notifications",
                      description: "Receive important updates through email.",
                    },
                    {
                      key: "newUserAlerts",
                      title: "New User Alerts",
                      description: "Get notified when a new user registers.",
                    },
                    {
                      key: "contactAlerts",
                      title: "Contact Form Alerts",
                      description: "Get notified about new contact messages.",
                    },
                  ].map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-4 border-b border-slate-100 pb-5"
                    >
                      <div>
                        <h3 className="font-semibold text-slate-800">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                          {item.description}
                        </p>
                      </div>

                      <input
                        type="checkbox"
                        checked={notifications[item.key]}
                        onChange={(e) =>
                          setNotifications({
                            ...notifications,
                            [item.key]: e.target.checked,
                          })
                        }
                        className="h-5 w-5 accent-[#0A3D6F]"
                      />
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={handleNotificationSave}
                    className="flex items-center gap-2 rounded-xl bg-[#0A3D6F] px-6 py-3 font-semibold text-white hover:bg-[#071F38]"
                  >
                    <Save size={17} />
                    Save Preferences
                  </button>
                </div>
              </section>
            )}

            {/* Security */}
            {activeTab === "security" && (
              <section>
                <h2 className="text-xl font-bold text-slate-900">
                  Security
                </h2>

                <p className="mb-7 mt-1 text-sm text-slate-500">
                  Review your administrator account security.
                </p>

                <div className="max-w-xl space-y-4">
                  <div className="flex items-start gap-4 rounded-xl border border-slate-200 p-5">
                    <ShieldCheck
                      className="mt-1 text-green-600"
                      size={24}
                    />

                    <div>
                      <h3 className="font-semibold text-slate-800">
                        Administrator Account
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        You are signed in to your administrator account.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 p-5">
                    <h3 className="font-semibold text-slate-800">
                      Login Email
                    </h3>
                    <p className="mt-2 break-all text-sm text-slate-500">
                      {admin.email}
                    </p>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 rounded-xl bg-red-50 px-5 py-3 font-semibold text-red-600 hover:bg-red-100"
                  >
                    <LogOut size={17} />
                    Logout from Account
                  </button>
                </div>
              </section>
            )}

          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
