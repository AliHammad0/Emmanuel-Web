
import { useEffect, useState } from "react";
import {
  Heart,
  RefreshCw,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  CalendarDays,
  Hash,
  Wallet,
} from "lucide-react";

const API_URL = "http://localhost:8080";

const formatAmount = (amount, currency) => {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency: currency || "NGN",
    maximumFractionDigits: 2,
  }).format(amount || 0);
};

const formatDate = (date) => {
  if (!date) return "N/A";

  return new Date(date).toLocaleDateString("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const statusStyles = {
  Confirmed: "bg-green-50 text-green-700 border-green-200",
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  Rejected: "bg-red-50 text-red-700 border-red-200",
};

const StatusIcon = ({ status }) => {
  if (status === "Confirmed") {
    return <CheckCircle size={15} />;
  }

  if (status === "Rejected") {
    return <XCircle size={15} />;
  }

  return <Clock size={15} />;
};

export default function MyDonations() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");

  const fetchDonations = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const token = localStorage.getItem("auth_token");

      if (!token) {
        throw new Error("Please login to view your donations.");
      }

      const response = await fetch(
        `${API_URL}/api/donations/my`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to load donations."
        );
      }

      setDonations(data.donations || []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  const confirmedCount = donations.filter(
    (item) => item.status === "Confirmed"
  ).length;

  const pendingCount = donations.filter(
    (item) => item.status === "Pending"
  ).length;

  const rejectedCount = donations.filter(
    (item) => item.status === "Rejected"
  ).length;

  const filteredDonations =
    filter === "All"
      ? donations
      : donations.filter((item) => item.status === filter);

  return (
    <div className="min-h-screen bg-[#F5F7FA] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#0A3D6F] flex items-center justify-center">
                <Heart className="text-[#C9A45C]" size={25} />
              </div>

              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#071F38]">
                  My Donations
                </h1>

                <p className="text-gray-500 text-sm mt-1">
                  View and track all your donations
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => fetchDonations(true)}
            disabled={refreshing}
            className="flex items-center justify-center gap-2 bg-[#0A3D6F] hover:bg-[#071F38] text-white px-5 py-3 rounded-xl font-semibold transition disabled:opacity-60"
          >
            <RefreshCw
              size={17}
              className={refreshing ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6 flex items-center gap-3">
            <AlertCircle size={20} />
            <p className="text-sm">{error}</p>
          </div>
        )}

        {/* Statistics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">
                Total Donations
              </span>
              <Heart className="text-[#0A3D6F]" size={21} />
            </div>
            <h2 className="text-3xl font-bold text-[#071F38] mt-3">
              {donations.length}
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">
                Confirmed
              </span>
              <CheckCircle className="text-green-600" size={21} />
            </div>
            <h2 className="text-3xl font-bold text-green-700 mt-3">
              {confirmedCount}
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">
                Pending
              </span>
              <Clock className="text-amber-500" size={21} />
            </div>
            <h2 className="text-3xl font-bold text-amber-600 mt-3">
              {pendingCount}
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">
                Rejected
              </span>
              <XCircle className="text-red-500" size={21} />
            </div>
            <h2 className="text-3xl font-bold text-red-600 mt-3">
              {rejectedCount}
            </h2>
          </div>
        </div>

        {/* Donation List */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

          <div className="p-5 sm:p-6 border-b border-gray-100">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-[#071F38]">
                  Donation History
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  {donations.length} donation(s) found
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {["All", "Pending", "Confirmed", "Rejected"].map(
                  (status) => (
                    <button
                      key={status}
                      onClick={() => setFilter(status)}
                      className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
                        filter === status
                          ? "bg-[#0A3D6F] text-white"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {status}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Loading */}
          {loading ? (
            <div className="py-20 text-center">
              <RefreshCw
                size={32}
                className="animate-spin text-[#0A3D6F] mx-auto"
              />
              <p className="text-gray-500 mt-4">
                Loading your donations...
              </p>
            </div>
          ) : filteredDonations.length === 0 ? (
            <div className="py-20 px-5 text-center">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto">
                <Heart size={30} className="text-[#0A3D6F]" />
              </div>

              <h3 className="text-xl font-bold text-[#071F38] mt-5">
                {donations.length === 0
                  ? "No Donations Yet"
                  : "No Donations Found"}
              </h3>

              <p className="text-gray-500 text-sm mt-2 max-w-sm mx-auto">
                {donations.length === 0
                  ? "Your donation history will appear here after you make your first donation."
                  : "There are no donations with this status."}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {filteredDonations.map((donation) => (
                <div
                  key={donation._id}
                  className="p-5 sm:p-6 hover:bg-gray-50/70 transition"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                    {/* Donation Details */}
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 shrink-0 rounded-xl bg-[#EFF5FA] flex items-center justify-center">
                        <Heart
                          size={22}
                          className="text-[#0A3D6F]"
                        />
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-bold text-[#071F38] text-base">
                          {donation.purpose || "Donation"}
                        </h3>

                        <div className="flex items-center gap-2 mt-2 text-gray-500 text-xs">
                          <Hash size={13} />
                          <span className="break-all">
                            {donation.trackingId || "Tracking ID unavailable"}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <CalendarDays size={14} />
                            {formatDate(donation.createdAt)}
                          </span>

                          <span className="flex items-center gap-1">
                            <Wallet size={14} />
                            {donation.paymentMethod || "Bank Transfer"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Amount & Status */}
                    <div className="flex items-center justify-between lg:justify-end gap-5 lg:min-w-[230px]">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">
                          Donation Amount
                        </p>

                        <p className="text-xl font-bold text-[#071F38]">
                          {formatAmount(
                            donation.amount,
                            donation.currency
                          )}
                        </p>
                      </div>

                      <div
                        className={`flex items-center gap-1.5 px-3 py-2 rounded-full border text-xs font-bold ${
                          statusStyles[donation.status] ||
                          "bg-gray-50 text-gray-600 border-gray-200"
                        }`}
                      >
                        <StatusIcon status={donation.status} />
                        {donation.status}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Note */}
        <div className="mt-6 bg-blue-50 border border-blue-100 rounded-xl p-4">
          <p className="text-sm text-[#0A3D6F]">
            <strong>Note:</strong> Your donation status will update after
            the administration verifies your bank transfer.
          </p>
        </div>

      </div>
    </div>
  );
}
