
import { useEffect, useMemo, useState } from "react";
import {
  Heart,
  Search,
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock,
  Wallet,
  Mail,
  Phone,
  Calendar,
  MessageSquare,
  Loader2,
  AlertCircle,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "https://emmanuel-web-backend.vercel.app"
).replace(/\/$/, "");

export default function Donations() {
  const [donations, setDonations] = useState([]);

  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    confirmed: 0,
    rejected: 0,
  });

  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");
  const [selectedDonation, setSelectedDonation] = useState(null);

  const getToken = () =>
    localStorage.getItem("adminToken") ||
    localStorage.getItem("auth_token") ||
    localStorage.getItem("token");

  // Fetch Donations
  const fetchDonations = async () => {
    try {
      setLoading(true);
      setError("");

      const token = getToken();

      if (!token) {
        throw new Error("Admin login required. Please login again.");
      }

      const response = await fetch(`${API_URL}/api/donations`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || data.success === false) {
        throw new Error(
          data.message || "Donations load nahi ho sakin."
        );
      }

      const list = Array.isArray(data.donations)
        ? data.donations
        : [];

      setDonations(list);

      setStats({
        total: data.total ?? list.length,

        pending:
          data.pendingCount ??
          list.filter((d) => d.status === "Pending").length,

        confirmed:
          data.confirmedCount ??
          list.filter((d) => d.status === "Confirmed").length,

        rejected:
          data.rejectedCount ??
          list.filter((d) => d.status === "Rejected").length,
      });
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  // Update Donation Status
  const updateStatus = async (id, status) => {
    const confirmed = window.confirm(
      `Are you sure you want to mark this donation as ${status}?`
    );

    if (!confirmed) return;

    try {
      setUpdatingId(id);
      setError("");

      const token = getToken();

      if (!token) {
        throw new Error("Admin login required. Please login again.");
      }

      const response = await fetch(
        `${API_URL}/api/donations/${encodeURIComponent(id)}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Status update nahi hua.");
      }

      await fetchDonations();

      setSelectedDonation((previous) =>
        previous?._id === id
          ? { ...previous, status }
          : previous
      );
    } catch (err) {
      alert(err.message || "Something went wrong.");
    } finally {
      setUpdatingId(null);
    }
  };

  // Search and Filter
  const filteredDonations = useMemo(() => {
    return donations.filter((donation) => {
      const matchesFilter =
        filter === "All" || donation.status === filter;

      const query = search.trim().toLowerCase();

      const matchesSearch = [
        donation.donorName,
        donation.email,
        donation.phone,
        donation.transactionReference,
      ]
        .filter(Boolean)
        .some((value) =>
          String(value).toLowerCase().includes(query)
        );

      return matchesFilter && matchesSearch;
    });
  }, [donations, filter, search]);

  // Format Date
  const formatDate = (date) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "N/A";
    }

    return parsedDate.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Format Amount
  const formatAmount = (amount, currency = "NGN") => {
    try {
      return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: currency || "NGN",
        maximumFractionDigits: 2,
      }).format(Number(amount || 0));
    } catch {
      return `${currency || "NGN"} ${Number(amount || 0).toLocaleString()}`;
    }
  };

  // Status Styling
  const statusStyle = (status) => {
    if (status === "Confirmed") {
      return "bg-green-50 text-green-700";
    }

    if (status === "Rejected") {
      return "bg-red-50 text-red-700";
    }

    return "bg-amber-50 text-amber-700";
  };

  // Statistics Cards
  const statCards = [
    {
      title: "Total Donations",
      value: stats.total,
      icon: Heart,
      color: "bg-blue-50 text-blue-700",
    },
    {
      title: "Pending",
      value: stats.pending,
      icon: Clock,
      color: "bg-amber-50 text-amber-700",
    },
    {
      title: "Confirmed",
      value: stats.confirmed,
      icon: CheckCircle,
      color: "bg-green-50 text-green-700",
    },
    {
      title: "Rejected",
      value: stats.rejected,
      icon: XCircle,
      color: "bg-red-50 text-red-700",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#C9A45C]">
              <Heart size={17} />
              DONATION MANAGEMENT
            </div>

            <h1 className="text-2xl font-bold text-[#071F38] sm:text-3xl">
              Donations
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              View and manage all donations received from supporters.
            </p>
          </div>

          <button
            onClick={fetchDonations}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#0A3D6F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#071F38] disabled:opacity-60"
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {card.title}
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-[#071F38]">
                      {card.value}
                    </h2>
                  </div>

                  <div className={`rounded-xl p-3 ${card.color}`}>
                    <Icon size={23} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Donations Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#071F38]">
                All Donations
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {filteredDonations.length} donations found
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  placeholder="Search donor..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-[#0A3D6F] sm:w-64"
                />
              </div>

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#0A3D6F]"
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="m-5 flex items-center gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle size={20} />
              {error}
            </div>
          )}

          {/* Loading */}
          {loading ? (
            <div className="flex min-h-64 items-center justify-center">
              <Loader2
                className="animate-spin text-[#0A3D6F]"
                size={35}
              />
            </div>
          ) : filteredDonations.length === 0 ? (
            <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
              <div className="mb-4 rounded-full bg-blue-50 p-5 text-[#0A3D6F]">
                <Heart size={32} />
              </div>

              <h3 className="font-bold text-[#071F38]">
                No donations found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Donations will appear here when someone submits the donation form.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-4">Donor</th>
                    <th className="px-5 py-4">Amount</th>
                    <th className="px-5 py-4">Date</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredDonations.map((donation) => (
                    <tr
                      key={donation._id}
                      className="hover:bg-slate-50"
                    >
                      <td className="px-5 py-4">
                        <p className="font-semibold text-[#071F38]">
                          {donation.donorName}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {donation.email}
                        </p>
                      </td>

                      <td className="px-5 py-4 font-bold text-[#071F38]">
                        {formatAmount(
                          donation.amount,
                          donation.currency
                        )}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {formatDate(donation.createdAt)}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle(
                            donation.status
                          )}`}
                        >
                          {donation.status}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              setSelectedDonation(donation)
                            }
                            className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                          >
                            View
                          </button>

                          {donation.status === "Pending" && (
                            <>
                              <button
                                disabled={updatingId === donation._id}
                                onClick={() =>
                                  updateStatus(
                                    donation._id,
                                    "Confirmed"
                                  )
                                }
                                className="rounded-lg bg-green-50 px-3 py-2 text-xs font-semibold text-green-700 hover:bg-green-100 disabled:opacity-50"
                              >
                                {updatingId === donation._id
                                  ? "Updating..."
                                  : "Confirm"}
                              </button>

                              <button
                                disabled={updatingId === donation._id}
                                onClick={() =>
                                  updateStatus(
                                    donation._id,
                                    "Rejected"
                                  )
                                }
                                className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                              >
                                Reject
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Donation Details Modal */}
      {selectedDonation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedDonation(null);
            }
          }}
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-xl">

            {/* Modal Header */}
            <div className="flex items-center justify-between border-b p-5">
              <div>
                <h2 className="text-xl font-bold text-[#071F38]">
                  Donation Details
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Donor information and payment details
                </p>
              </div>

              <button
                onClick={() => setSelectedDonation(null)}
                className="rounded-lg px-3 py-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            <div className="space-y-5 p-5">

              {/* Amount */}
              <div className="rounded-xl bg-[#071F38] p-5 text-white">
                <p className="text-sm text-blue-100">
                  Donation Amount
                </p>

                <h3 className="mt-2 text-3xl font-bold">
                  {formatAmount(
                    selectedDonation.amount,
                    selectedDonation.currency
                  )}
                </h3>

                <span className="mt-3 inline-block rounded-full bg-white/10 px-3 py-1 text-xs">
                  {selectedDonation.status}
                </span>
              </div>

              {/* Details */}
              <div className="space-y-4 text-sm">
                <div className="flex items-center gap-3">
                  <Heart className="text-[#C9A45C]" size={19} />
                  <div>
                    <p className="text-xs text-slate-400">
                      Full Name
                    </p>
                    <p className="font-semibold text-[#071F38]">
                      {selectedDonation.donorName}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="text-[#C9A45C]" size={19} />
                  <div>
                    <p className="text-xs text-slate-400">Email</p>
                    <p className="font-semibold text-[#071F38]">
                      {selectedDonation.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="text-[#C9A45C]" size={19} />
                  <div>
                    <p className="text-xs text-slate-400">Phone</p>
                    <p className="font-semibold text-[#071F38]">
                      {selectedDonation.phone || "Not provided"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Wallet className="text-[#C9A45C]" size={19} />
                  <div>
                    <p className="text-xs text-slate-400">
                      Payment Method
                    </p>
                    <p className="font-semibold text-[#071F38]">
                      {selectedDonation.paymentMethod || "Not provided"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Calendar className="text-[#C9A45C]" size={19} />
                  <div>
                    <p className="text-xs text-slate-400">
                      Donation Date
                    </p>
                    <p className="font-semibold text-[#071F38]">
                      {formatDate(selectedDonation.createdAt)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageSquare
                    className="mt-1 text-[#C9A45C]"
                    size={19}
                  />

                  <div>
                    <p className="text-xs text-slate-400">
                      Message / Prayer Request
                    </p>

                    <p className="mt-1 whitespace-pre-wrap font-medium text-[#071F38]">
                      {selectedDonation.message ||
                        selectedDonation.prayerRequest ||
                        "No message provided."}
                    </p>
                  </div>
                </div>

                {selectedDonation.transactionReference && (
                  <div>
                    <p className="text-xs text-slate-400">
                      Transaction Reference
                    </p>

                    <p className="mt-1 break-all font-semibold text-[#071F38]">
                      {selectedDonation.transactionReference}
                    </p>
                  </div>
                )}
              </div>

              {/* Actions */}
              {selectedDonation.status === "Pending" && (
                <div className="flex flex-col gap-3 border-t pt-5 sm:flex-row">
                  <button
                    disabled={updatingId === selectedDonation._id}
                    onClick={() =>
                      updateStatus(
                        selectedDonation._id,
                        "Confirmed"
                      )
                    }
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 py-3 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                  >
                    <CheckCircle size={17} />
                    Confirm Donation
                  </button>

                  <button
                    disabled={updatingId === selectedDonation._id}
                    onClick={() =>
                      updateStatus(
                        selectedDonation._id,
                        "Rejected"
                      )
                    }
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                  >
                    <XCircle size={17} />
                    Reject
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
