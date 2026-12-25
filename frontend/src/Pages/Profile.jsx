
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  Camera,
  LogOut,
  Edit3,
  Save,
  X,
  Calendar,
  ShieldCheck,
  ArrowLeft,
  LoaderCircle,
  FileText,
  Lock,
  Eye,
  EyeOff,
  KeyRound,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "https://emmanuel-web-backend.vercel.app"
).replace(/\/$/, "");

const AUTH_URL = `${API_URL}/api/auth`;

export default function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("personal");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    about: "",
    avatar: "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [editing, setEditing] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  // API response helper
  const getResponseData = async (response) => {
    const data = await response.json().catch(() => ({}));

    if (!response.ok || data.success === false) {
      throw new Error(
        data.message || `Request failed (${response.status})`
      );
    }

    return data;
  };

  // Logout on expired session
  const handleSessionExpired = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.dispatchEvent(new Event("auth-change"));
    navigate("/login", { replace: true });
  };

  // Fetch Profile
  const fetchProfile = async () => {
    const authToken =
      localStorage.getItem("auth_token") ||
      localStorage.getItem("token");

    if (!authToken) {
      navigate("/login", { replace: true });
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${AUTH_URL}/profile`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });

      if (response.status === 401) {
        handleSessionExpired();
        return;
      }

      const data = await getResponseData(response);

      if (!data.user) {
        throw new Error("User profile not found.");
      }

      setUser(data.user);

      setFormData({
        name: data.user.name || "",
        phone: data.user.phone || "",
        about: data.user.about || "",
        avatar: data.user.avatar || "",
      });

      localStorage.setItem("auth_user", JSON.stringify(data.user));
      localStorage.setItem("user", JSON.stringify(data.user));
    } catch (err) {
      console.error("FETCH PROFILE ERROR:", err);
      setError(err.message || "Unable to load profile.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // Profile Input
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Update Profile
  const handleSave = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (formData.name.trim().length < 2) {
      setError("Name must contain at least 2 characters.");
      return;
    }

    const authToken =
      localStorage.getItem("auth_token") ||
      localStorage.getItem("token");

    if (!authToken) {
      handleSessionExpired();
      return;
    }

    try {
      setSaving(true);

      const response = await fetch(`${AUTH_URL}/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          about: formData.about.trim(),
          avatar: formData.avatar.trim(),
        }),
      });

      if (response.status === 401) {
        handleSessionExpired();
        return;
      }

      const data = await getResponseData(response);

      if (!data.user) {
        throw new Error("Updated profile was not returned by server.");
      }

      setUser(data.user);

      setFormData({
        name: data.user.name || "",
        phone: data.user.phone || "",
        about: data.user.about || "",
        avatar: data.user.avatar || "",
      });

      localStorage.setItem("auth_user", JSON.stringify(data.user));
      localStorage.setItem("user", JSON.stringify(data.user));

      window.dispatchEvent(new Event("auth-change"));

      setEditing(false);
      setSuccess("Profile updated successfully!");
    } catch (err) {
      console.error("UPDATE PROFILE ERROR:", err);
      setError(err.message || "Unable to update profile.");
    } finally {
      setSaving(false);
    }
  };

  // Cancel Editing
  const handleCancel = () => {
    setFormData({
      name: user?.name || "",
      phone: user?.phone || "",
      about: user?.about || "",
      avatar: user?.avatar || "",
    });

    setEditing(false);
    setError("");
    setSuccess("");
  };

  // Password Input
  const handlePasswordInput = (e) => {
    setPasswordData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Change Password
  const handleChangePassword = async (e) => {
    e.preventDefault();

    setPasswordError("");
    setPasswordSuccess("");

    const {
      currentPassword,
      newPassword,
      confirmPassword,
    } = passwordData;

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError("Please fill in all password fields.");
      return;
    }

    if (newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    if (currentPassword === newPassword) {
      setPasswordError(
        "New password must be different from current password."
      );
      return;
    }

    const authToken =
      localStorage.getItem("auth_token") ||
      localStorage.getItem("token");

    if (!authToken) {
      handleSessionExpired();
      return;
    }

    try {
      setPasswordSaving(true);

      const response = await fetch(
        `${AUTH_URL}/change-password`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${authToken}`,
          },
          body: JSON.stringify(passwordData),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (response.status === 401) {
        const message = data.message?.toLowerCase() || "";

        if (
          message.includes("token") ||
          message.includes("unauthorized") ||
          message.includes("session") ||
          message.includes("expired")
        ) {
          handleSessionExpired();
          return;
        }

        throw new Error(
          data.message || "Current password is incorrect."
        );
      }

      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Password change failed.");
      }

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setShowPasswords({
        current: false,
        new: false,
        confirm: false,
      });

      setPasswordSuccess(
        data.message || "Password changed successfully!"
      );
    } catch (err) {
      console.error("CHANGE PASSWORD ERROR:", err);
      setPasswordError(
        err.message || "Unable to change password."
      );
    } finally {
      setPasswordSaving(false);
    }
  };

  // Toggle Password Visibility
  const togglePasswordVisibility = (field) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.dispatchEvent(new Event("auth-change"));
    navigate("/login", { replace: true });
  };

  // Initials
  const getInitials = (name) => {
    return (
      name
        ?.split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0])
        .join("")
        .toUpperCase() || "U"
    );
  };

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center">
        <div className="text-center">
          <LoaderCircle
            size={42}
            className="animate-spin text-[#C9A45C] mx-auto"
          />
          <p className="text-gray-500 mt-4">
            Loading your profile...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-[#F5F7FA] py-10 px-4 sm:px-6"
      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
    >
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#C9A45C] mb-3 transition"
            >
              <ArrowLeft size={16} />
              Back to Website
            </Link>

            <h1 className="text-3xl font-bold text-[#071F38]">
              My Profile
            </h1>

            <p className="text-gray-500 mt-1">
              Manage your personal information and account.
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-2 px-5 py-3 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 font-semibold transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-3 mb-7">
          <button
            type="button"
            onClick={() => {
              setActiveTab("personal");
              setError("");
              setSuccess("");
            }}
            className={`flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-xl font-semibold transition ${
              activeTab === "personal"
                ? "bg-[#071F38] text-white shadow-md"
                : "bg-white text-gray-600 border border-gray-200 hover:border-[#C9A45C]"
            }`}
          >
            <User size={18} />
            Personal Information
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("password");
              setPasswordError("");
              setPasswordSuccess("");
            }}
            className={`flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-xl font-semibold transition ${
              activeTab === "password"
                ? "bg-[#071F38] text-white shadow-md"
                : "bg-white text-gray-600 border border-gray-200 hover:border-[#C9A45C]"
            }`}
          >
            <KeyRound size={18} />
            Change Password
          </button>
        </div>

        {/* Profile Messages */}
        {activeTab === "personal" && error && (
          <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-5 text-sm">
            <AlertCircle size={19} />
            {error}
          </div>
        )}

        {activeTab === "personal" && success && (
          <div className="flex items-center gap-3 bg-green-50 border border-green-200 text-green-700 rounded-xl p-4 mb-5 text-sm">
            <CheckCircle size={19} />
            {success}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Profile Card */}
          <aside className="bg-[#071F38] text-white rounded-2xl p-7 shadow-lg h-fit">
            <div className="flex flex-col items-center text-center">

              <div className="w-28 h-28 rounded-full border-4 border-[#C9A45C] bg-white/10 flex items-center justify-center overflow-hidden mb-5">
                {formData.avatar ? (
                  <img
                    src={formData.avatar}
                    alt="Profile"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <span className="text-3xl font-bold text-[#C9A45C]">
                    {getInitials(user?.name)}
                  </span>
                )}
              </div>

              <h2 className="text-xl font-bold">
                {user?.name || "User"}
              </h2>

              <p className="text-gray-300 text-sm mt-1 break-all">
                {user?.email}
              </p>

              <span className="mt-4 inline-flex items-center gap-2 bg-[#C9A45C]/20 text-[#E8CB8E] px-4 py-2 rounded-full text-xs font-semibold">
                <ShieldCheck size={15} />
                {user?.role || "User"} Account
              </span>

              <div className="w-full border-t border-white/15 mt-7 pt-6 text-left">
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <Calendar size={18} className="text-[#C9A45C]" />

                  <div>
                    <p className="text-xs text-gray-400">
                      Member Since
                    </p>

                    <p className="text-white mt-1">
                      {user?.createdAt
                        ? new Date(user.createdAt).toLocaleDateString()
                        : "Not available"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Content */}
          <main className="md:col-span-2 min-w-0">

            {/* Personal Information */}
            {activeTab === "personal" && (
              <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">

                <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
                  <div>
                    <h2 className="text-xl font-bold text-[#071F38]">
                      Personal Information
                    </h2>

                    <p className="text-gray-500 text-sm mt-1">
                      Update your account details.
                    </p>
                  </div>

                  {!editing && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditing(true);
                        setError("");
                        setSuccess("");
                      }}
                      className="flex items-center gap-2 bg-[#071F38] hover:bg-[#0A3D6F] text-white px-5 py-3 rounded-xl transition"
                    >
                      <Edit3 size={16} />
                      Edit Profile
                    </button>
                  )}
                </div>

                <form onSubmit={handleSave} className="space-y-6">

                  {/* Name */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name
                    </label>

                    <div className="relative">
                      <User
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        disabled={!editing}
                        required
                        minLength={2}
                        maxLength={50}
                        placeholder="Enter your name"
                        className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 outline-none focus:border-[#C9A45C] focus:ring-2 focus:ring-[#C9A45C]/10 disabled:bg-gray-50 disabled:text-gray-600 transition"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address
                    </label>

                    <div className="relative">
                      <Mail
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type="email"
                        value={user?.email || ""}
                        disabled
                        className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 bg-gray-50 text-gray-500 outline-none"
                      />
                    </div>

                    <p className="text-xs text-gray-400 mt-2">
                      Email address cannot be changed here.
                    </p>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number
                    </label>

                    <div className="relative">
                      <Phone
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        disabled={!editing}
                        placeholder="Enter phone number"
                        className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 outline-none focus:border-[#C9A45C] disabled:bg-gray-50 disabled:text-gray-600 transition"
                      />
                    </div>
                  </div>

                  {/* Avatar */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Profile Image URL
                    </label>

                    <div className="relative">
                      <Camera
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type="url"
                        name="avatar"
                        value={formData.avatar}
                        onChange={handleChange}
                        disabled={!editing}
                        placeholder="https://example.com/photo.jpg"
                        className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 outline-none focus:border-[#C9A45C] disabled:bg-gray-50 disabled:text-gray-600 transition"
                      />
                    </div>
                  </div>

                  {/* About */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      About Me
                    </label>

                    <div className="relative">
                      <FileText
                        size={18}
                        className="absolute left-3 top-4 text-gray-400"
                      />

                      <textarea
                        name="about"
                        value={formData.about}
                        onChange={handleChange}
                        disabled={!editing}
                        rows={4}
                        maxLength={500}
                        placeholder="Tell us something about yourself..."
                        className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 outline-none focus:border-[#C9A45C] disabled:bg-gray-50 disabled:text-gray-600 resize-none transition"
                      />
                    </div>

                    {editing && (
                      <p className="text-xs text-gray-400 text-right mt-1">
                        {formData.about.length}/500
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  {editing && (
                    <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-100">
                      <button
                        type="submit"
                        disabled={saving}
                        className="flex items-center justify-center gap-2 bg-[#C9A45C] hover:bg-[#B58B54] text-[#071F38] font-bold px-6 py-3 rounded-xl transition disabled:opacity-60"
                      >
                        {saving ? (
                          <>
                            <LoaderCircle size={18} className="animate-spin" />
                            Saving...
                          </>
                        ) : (
                          <>
                            <Save size={18} />
                            Save Changes
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={handleCancel}
                        disabled={saving}
                        className="flex items-center justify-center gap-2 border border-gray-300 text-gray-600 hover:bg-gray-50 px-6 py-3 rounded-xl transition"
                      >
                        <X size={18} />
                        Cancel
                      </button>
                    </div>
                  )}
                </form>
              </section>
            )}

            {/* Change Password */}
            {activeTab === "password" && (
              <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">

                <div className="flex items-center gap-3 mb-7">
                  <div className="w-12 h-12 rounded-xl bg-[#F8F3E9] flex items-center justify-center">
                    <KeyRound size={23} className="text-[#A77B35]" />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-[#071F38]">
                      Change Password
                    </h2>

                    <p className="text-gray-500 text-sm mt-1">
                      Update your account password securely.
                    </p>
                  </div>
                </div>

                {passwordError && (
                  <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-5 text-sm">
                    <AlertCircle size={19} />
                    {passwordError}
                  </div>
                )}

                {passwordSuccess && (
                  <div className="flex items-center gap-3 bg-green-50 border border-green-200 text-green-700 rounded-xl p-4 mb-5 text-sm">
                    <CheckCircle size={19} />
                    {passwordSuccess}
                  </div>
                )}

                <form
                  onSubmit={handleChangePassword}
                  className="max-w-xl space-y-5"
                >

                  {/* Current Password */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Current Password
                    </label>

                    <div className="relative">
                      <Lock
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type={showPasswords.current ? "text" : "password"}
                        name="currentPassword"
                        value={passwordData.currentPassword}
                        onChange={handlePasswordInput}
                        placeholder="Enter current password"
                        autoComplete="current-password"
                        required
                        className="w-full border border-gray-200 rounded-xl pl-10 pr-12 py-3 outline-none focus:border-[#C9A45C] focus:ring-2 focus:ring-[#C9A45C]/10 transition"
                      />

                      <button
                        type="button"
                        onClick={() => togglePasswordVisibility("current")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#071F38]"
                        aria-label="Toggle current password visibility"
                      >
                        {showPasswords.current ? (
                          <EyeOff size={19} />
                        ) : (
                          <Eye size={19} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* New Password */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      New Password
                    </label>

                    <div className="relative">
                      <Lock
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type={showPasswords.new ? "text" : "password"}
                        name="newPassword"
                        value={passwordData.newPassword}
                        onChange={handlePasswordInput}
                        placeholder="Enter new password"
                        autoComplete="new-password"
                        minLength={6}
                        required
                        className="w-full border border-gray-200 rounded-xl pl-10 pr-12 py-3 outline-none focus:border-[#C9A45C] focus:ring-2 focus:ring-[#C9A45C]/10 transition"
                      />

                      <button
                        type="button"
                        onClick={() => togglePasswordVisibility("new")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#071F38]"
                        aria-label="Toggle new password visibility"
                      >
                        {showPasswords.new ? (
                          <EyeOff size={19} />
                        ) : (
                          <Eye size={19} />
                        )}
                      </button>
                    </div>

                    <p className="text-xs text-gray-400 mt-2">
                      Password must contain at least 6 characters.
                    </p>
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Confirm New Password
                    </label>

                    <div className="relative">
                      <Lock
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type={showPasswords.confirm ? "text" : "password"}
                        name="confirmPassword"
                        value={passwordData.confirmPassword}
                        onChange={handlePasswordInput}
                        placeholder="Confirm new password"
                        autoComplete="new-password"
                        minLength={6}
                        required
                        className="w-full border border-gray-200 rounded-xl pl-10 pr-12 py-3 outline-none focus:border-[#C9A45C] focus:ring-2 focus:ring-[#C9A45C]/10 transition"
                      />

                      <button
                        type="button"
                        onClick={() => togglePasswordVisibility("confirm")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#071F38]"
                        aria-label="Toggle confirm password visibility"
                      >
                        {showPasswords.confirm ? (
                          <EyeOff size={19} />
                        ) : (
                          <Eye size={19} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Submit */}
                  <div className="pt-4 border-t border-gray-100">
                    <button
                      type="submit"
                      disabled={passwordSaving}
                      className="flex items-center justify-center gap-2 bg-[#071F38] hover:bg-[#0A3D6F] text-white font-semibold px-6 py-3 rounded-xl transition disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {passwordSaving ? (
                        <>
                          <LoaderCircle size={18} className="animate-spin" />
                          Updating Password...
                        </>
                      ) : (
                        <>
                          <ShieldCheck size={18} />
                          Update Password
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </section>
            )}
          </main>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-400 text-sm mt-8">
          © {new Date().getFullYear()} ETechCore Solution. All rights reserved.
        </p>
      </div>
    </div>
  );
}
