
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  CheckCircle,
  Clock,
  XCircle,
  MessageSquare,
  FileText,
  RefreshCw,
  ArrowUpRight,
  Wallet,
  CalendarDays,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:8080"
).replace(/\/$/, "");

const getToken = () =>
  localStorage.getItem("adminToken") ||
  localStorage.getItem("auth_token") ||
  localStorage.getItem("chatly_token");

const fetchData = async (endpoint) => {
  const token = getToken();

  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Request failed: ${endpoint}`);
  }

  return data;
};

const getList = (data, keys = []) => {
  if (Array.isArray(data)) return data;

  for (const key of keys) {
    if (Array.isArray(data?.[key])) return data[key];
  }

  return [];
};

const formatAmount = (amount, currency = "NGN") => {
  const value = Number(amount || 0);

  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(value);
};

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const normalizeStatus = (status) =>
  String(status || "").trim().toLowerCase();

function StatCard({ title, value, icon: Icon, color, description }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-3xl font-bold text-slate-900">
            {value}
          </h3>
        </div>

        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={23} />
        </div>
      </div>

      {description && (
        <p className="mt-3 text-xs text-slate-500">{description}</p>
      )}
    </div>
  );
}

export default function Dashboard() {
  const [donations, setDonations] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [blogs, setBlogs] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      // Correct admin donations endpoint
      const donationResult = await fetchData("/api/donations");

      const donationList = getList(donationResult, [
        "donations",
        "data",
        "results",
      ]);

      setDonations(donationList);

      // Other dashboard sections
      const [contactResult, blogResult] = await Promise.allSettled([
        fetchData("/api/contacts"),
        fetchData("/api/blogs/admin/all"),
      ]);

      if (contactResult.status === "fulfilled") {
        setContacts(
          getList(contactResult.value, ["contacts", "messages", "data"])
        );
      } else {
        setContacts([]);
      }

      if (blogResult.status === "fulfilled") {
        setBlogs(getList(blogResult.value, ["blogs", "data", "results"]));
      } else {
        setBlogs([]);
      }
    } catch (err) {
      console.error("Dashboard loading error:", err);
      setError(err.message || "Dashboard data load nahi ho saka.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  // Calculate donation statistics from the actual donations list
  const totalDonations = donations.length;

  const confirmedDonations = donations.filter(
    (donation) => normalizeStatus(donation.status) === "confirmed"
  );

  const pendingDonations = donations.filter(
    (donation) => normalizeStatus(donation.status) === "pending"
  );

  const rejectedDonations = donations.filter(
    (donation) => normalizeStatus(donation.status) === "rejected"
  );

  const confirmedAmount = confirmedDonations.reduce(
    (total, donation) => total + Number(donation.amount || 0),
    0
  );

  const recentDonations = [...donations]
    .sort(
      (a, b) =>
        new Date(b.createdAt || b.date || 0) -
        new Date(a.createdAt || a.date || 0)
    )
    .slice(0, 5);

  const recentContacts = [...contacts]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    )
    .slice(0, 5);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <RefreshCw className="mx-auto animate-spin text-[#0A3D6F]" size={35} />
          <p className="mt-3 text-sm text-slate-500">
            Loading dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Welcome back! Here is your website overview.
          </p>
        </div>

        <button
          onClick={loadDashboard}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A3D6F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#082f55]"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Main Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Donations"
          value={totalDonations}
          icon={Heart}
          color="bg-blue-50 text-blue-700"
          description="All received donations"
        />

        <StatCard
          title="Confirmed Donations"
          value={confirmedDonations.length}
          icon={CheckCircle}
          color="bg-green-50 text-green-700"
          description="Successfully confirmed"
        />

        <StatCard
          title="Pending Donations"
          value={pendingDonations.length}
          icon={Clock}
          color="bg-amber-50 text-amber-700"
          description="Waiting for confirmation"
        />

        <StatCard
          title="Rejected Donations"
          value={rejectedDonations.length}
          icon={XCircle}
          color="bg-red-50 text-red-700"
          description="Rejected donations"
        />
      </div>

      {/* Other Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <StatCard
          title="Contact Messages"
          value={contacts.length}
          icon={MessageSquare}
          color="bg-purple-50 text-purple-700"
          description="Messages received from visitors"
        />

        <StatCard
          title="Total Blogs"
          value={blogs.length}
          icon={FileText}
          color="bg-orange-50 text-orange-700"
          description="Published and draft blogs"
        />
      </div>

      {/* Financial Overview */}
      <div className="rounded-2xl bg-gradient-to-r from-[#0A3D6F] to-[#071F38] p-6 text-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-blue-100">
              <Wallet size={19} />
              <span className="text-sm font-medium">
                Confirmed Donation Amount
              </span>
            </div>

            <h2 className="mt-3 text-3xl font-bold">
              {formatAmount(confirmedAmount)}
            </h2>

            <p className="mt-2 text-sm text-blue-100">
              Total amount from confirmed donations
            </p>
          </div>

          <Link
            to="/admin/donations"
            className="inline-flex items-center gap-2 self-start rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#0A3D6F] transition hover:bg-blue-50 sm:self-center"
          >
            Manage Donations
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>

      {/* Recent Donations */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Recent Donations
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Latest donations received from supporters
            </p>
          </div>

          <Link
            to="/admin/donations"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#0A3D6F] hover:underline"
          >
            View All
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {recentDonations.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No donations found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Donor</th>
                  <th className="px-5 py-4 font-semibold">Amount</th>
                  <th className="px-5 py-4 font-semibold">Date</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {recentDonations.map((donation) => {
                  const status = normalizeStatus(donation.status);

                  const donorName =
                    donation.donor?.name ||
                    donation.name ||
                    donation.donorName ||
                    "Anonymous";

                  const donorEmail =
                    donation.donor?.email ||
                    donation.email ||
                    donation.donorEmail ||
                    "";

                  return (
                    <tr
                      key={donation._id || donation.id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-800">
                          {donorName}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {donorEmail}
                        </p>
                      </td>

                      <td className="px-5 py-4 font-semibold text-slate-800">
                        {formatAmount(
                          donation.amount,
                          donation.currency || "NGN"
                        )}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        <span className="inline-flex items-center gap-2">
                          <CalendarDays size={15} />
                          {formatDate(
                            donation.createdAt || donation.date
                          )}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                            status === "confirmed"
                              ? "bg-green-100 text-green-700"
                              : status === "pending"
                              ? "bg-amber-100 text-amber-700"
                              : status === "rejected"
                              ? "bg-red-100 text-red-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {donation.status || "Unknown"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Recent Messages */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Recent Messages
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Latest messages from website visitors
            </p>
          </div>

          <Link
            to="/admin/contacts"
            className="text-sm font-semibold text-[#0A3D6F] hover:underline"
          >
            View All
          </Link>
        </div>

        {recentContacts.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No messages found.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentContacts.map((contact) => (
              <div
                key={contact._id || contact.id}
                className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-semibold text-slate-800">
                    {contact.name || "Website Visitor"}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {contact.email || ""}
                  </p>
                  <p className="mt-2 line-clamp-1 text-sm text-slate-600">
                    {contact.message || contact.subject || "New message"}
                  </p>
                </div>

                <span className="text-xs text-slate-400">
                  {formatDate(contact.createdAt)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
