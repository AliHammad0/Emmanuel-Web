
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Heart,
  ArrowRight,
  CheckCircle,
  LoaderCircle,
  AlertCircle,
  Copy,
  Building2,
  MessageCircle,
  ShieldCheck,
  ClipboardCheck,
  Hash,
  ArrowLeft,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "https://emmanuel-web-backend.vercel.app"
).replace(/\/$/, "");

const BANK_DETAILS = {
  bankName: "FCMB",
  accountNumber: "1039275460",
  accountName: "Emmanuel Chidebere Joseph",
};

const WHATSAPP_NUMBER = "2348162591575";

const donationAmounts = [1000, 2500, 5000, 10000];

const INITIAL_FORM = {
  fullName: "",
  email: "",
  phone: "",
  amount: "5000",
  purpose: "Mission Support",
  prayerRequest: "",
};

export default function Donation() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [donationResult, setDonationResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const selectAmount = (amount) => {
    setFormData((prev) => ({
      ...prev,
      amount: String(amount),
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");

    const token =
      localStorage.getItem("auth_token") ||
      localStorage.getItem("token");

    const amount = Number(formData.amount);

    if (!token) {
      setError("Please login first before submitting a donation.");
      return;
    }

    if (formData.fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (!formData.email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!formData.phone.trim()) {
      setError("Please enter your phone number.");
      return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Please enter a valid donation amount.");
      return;
    }

    try {
      setLoading(true);

      const submittedDetails = {
        fullName: formData.fullName.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        amount,
        purpose: formData.purpose,
        prayerRequest: formData.prayerRequest.trim(),
      };

      const response = await fetch(`${API_URL}/api/donations`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...submittedDetails,
          currency: "NGN",
          paymentMethod: "Bank Transfer",
        }),
      });

      const contentType =
        response.headers.get("content-type") || "";

      let data = {};

      if (contentType.includes("application/json")) {
        data = await response.json();
      } else {
        throw new Error(
          "Server returned an invalid response. Please check your backend."
        );
      }

      if (response.status === 401) {
        throw new Error(
          data.message ||
            "Your login session is invalid or expired. Please login again."
        );
      }

      if (response.status === 403) {
        throw new Error(
          data.message ||
            "You do not have permission to submit a donation."
        );
      }

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to submit donation. Please try again."
        );
      }

      const donation = data.donation;

      if (!donation) {
        throw new Error(
          "Donation was submitted, but the server did not return donation details."
        );
      }

      setDonationResult({
        ...submittedDetails,
        ...donation,
        fullName:
          donation.fullName ||
          donation.donorName ||
          submittedDetails.fullName,
        email: donation.email || submittedDetails.email,
        phone: donation.phone || submittedDetails.phone,
        amount: donation.amount ?? submittedDetails.amount,
        purpose: donation.purpose || submittedDetails.purpose,
        trackingId: donation.trackingId || "",
        bankDetails: data.bankDetails || BANK_DETAILS,
      });

      setFormData({ ...INITIAL_FORM });

      setTimeout(() => {
        document.getElementById("donation-card")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 150);
    } catch (err) {
      console.error("DONATION SUBMISSION ERROR:", err);

      if (err instanceof TypeError) {
        setError(
          "Cannot connect to the server. Please check your internet connection."
        );
      } else {
        setError(
          err.message || "Something went wrong. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const copyAccountNumber = async () => {
    try {
      await navigator.clipboard.writeText(
        donationResult?.bankDetails?.accountNumber ||
          BANK_DETAILS.accountNumber
      );

      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setError(
        "Unable to copy account number. Please copy it manually."
      );
    }
  };

  const sendPaymentProof = () => {
    if (!donationResult) return;

    const message = [
      "Hello ETechCore Solution,",
      "",
      "I have made a donation through your website.",
      "",
      `Name: ${donationResult.fullName || ""}`,
      `Email: ${donationResult.email || ""}`,
      `Phone: ${donationResult.phone || ""}`,
      `Amount: NGN ${Number(donationResult.amount).toLocaleString("en-NG")}`,
      `Purpose: ${donationResult.purpose || ""}`,
      `Donation ID: ${donationResult.trackingId || ""}`,
      "",
      "I am sharing my payment receipt for verification.",
    ].join("\n");

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="min-h-screen bg-[#F7F8FA] text-[#071F38]"
      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
    >
      <style>{`
        .donation-input {
          width: 100%;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          padding: 14px 15px;
          outline: none;
          color: #071F38;
          background: white;
          transition: border .2s, box-shadow .2s;
        }

        .donation-input:focus {
          border-color: #C9A45C;
          box-shadow: 0 0 0 3px rgba(201,164,92,.15);
        }

        .amount-card {
          transition: all .25s ease;
        }

        .amount-card:hover,
        .amount-card.selected {
          border-color: #C9A45C;
          background: rgba(201,164,92,.14);
          transform: translateY(-3px);
        }

        .donation-button {
          transition: all .25s ease;
        }

        .donation-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 25px rgba(201,164,92,.25);
        }

        .bank-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          padding: 17px 0;
          border-bottom: 1px solid #e5e7eb;
        }

        .bank-row:last-child {
          border-bottom: none;
        }
      `}</style>

      {/* HEADER */}
      <section className="relative overflow-hidden bg-[#071F38] px-5 py-16 md:py-20">
        <div className="absolute -left-20 -top-28 h-72 w-72 rounded-full bg-[#C9A45C]/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-[#C9A45C]/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C9A45C]">
            <Heart size={32} className="text-[#071F38]" />
          </div>

          <p className="mb-4 text-sm font-bold uppercase tracking-[3px] text-[#C9A45C]">
            ETechCore Solution
          </p>

          <h1 className="mb-5 text-3xl font-bold text-white md:text-5xl">
            Support Our Mission
          </h1>

          <p className="mx-auto max-w-2xl leading-8 text-gray-300">
            Your generosity can help support meaningful initiatives
            and make a positive difference. Thank you for your kindness.
          </p>
        </div>
      </section>

      {/* DONATION SECTION */}
      <section id="donate" className="px-5 py-14 md:py-20">
        <div className="mx-auto max-w-3xl">
          <div
            id="donation-card"
            className="rounded-3xl border border-gray-100 bg-white p-6 shadow-xl sm:p-9 md:p-12"
          >
            {!donationResult ? (
              <>
                <div className="mb-9">
                  <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#B58B54]">
                    Make A Contribution
                  </p>

                  <h2 className="text-2xl font-bold text-[#071F38] md:text-3xl">
                    Donation Details
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-gray-500">
                    Please complete the information below to continue
                    with your bank transfer donation.
                  </p>
                </div>

                <form onSubmit={handleSubmit}>
                  {/* PERSONAL INFORMATION */}
                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-semibold">
                        Full Name *
                      </label>

                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="donation-input"
                        minLength={2}
                        maxLength={100}
                        autoComplete="name"
                        required
                        disabled={loading}
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold">
                        Email Address *
                      </label>

                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="example@email.com"
                        className="donation-input"
                        autoComplete="email"
                        required
                        disabled={loading}
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold">
                        Phone Number / WhatsApp *
                      </label>

                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+234..."
                        className="donation-input"
                        autoComplete="tel"
                        required
                        disabled={loading}
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold">
                        Currency
                      </label>

                      <input
                        type="text"
                        value="NGN - Nigerian Naira"
                        readOnly
                        className="donation-input bg-gray-50"
                      />
                    </div>
                  </div>

                  {/* PURPOSE */}
                  <div className="mt-7">
                    <label className="mb-2 block text-sm font-semibold">
                      Donation Purpose *
                    </label>

                    <select
                      name="purpose"
                      value={formData.purpose}
                      onChange={handleChange}
                      className="donation-input"
                      required
                      disabled={loading}
                    >
                      <option value="Tithe">Tithe</option>
                      <option value="Offering">Offering</option>
                      <option value="Mission Support">Mission Support</option>
                      <option value="Seed">Seed</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {/* AMOUNT */}
                  <div className="mt-8">
                    <label className="mb-4 block text-sm font-semibold">
                      Select Donation Amount *
                    </label>

                    <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {donationAmounts.map((amount) => (
                        <button
                          key={amount}
                          type="button"
                          disabled={loading}
                          onClick={() => selectAmount(amount)}
                          className={`amount-card rounded-xl border px-2 py-4 font-bold ${
                            Number(formData.amount) === amount
                              ? "selected"
                              : "border-gray-200"
                          }`}
                        >
                          ₦{amount.toLocaleString("en-NG")}
                        </button>
                      ))}
                    </div>

                    <label className="mb-2 block text-sm font-semibold">
                      Or Enter Custom Amount
                    </label>

                    <input
                      type="number"
                      name="amount"
                      value={formData.amount}
                      onChange={handleChange}
                      placeholder="Enter amount in NGN"
                      className="donation-input"
                      min="1"
                      step="any"
                      required
                      disabled={loading}
                    />
                  </div>

                  {/* PRAYER REQUEST */}
                  <div className="mt-7">
                    <label className="mb-2 block text-sm font-semibold">
                      Prayer Request{" "}
                      <span className="font-normal text-gray-400">
                        (Optional)
                      </span>
                    </label>

                    <textarea
                      name="prayerRequest"
                      value={formData.prayerRequest}
                      onChange={handleChange}
                      placeholder="Share your prayer request..."
                      rows={4}
                      maxLength={1000}
                      className="donation-input resize-y"
                      disabled={loading}
                    />
                  </div>

                  {/* ERROR */}
                  {error && (
                    <div className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
                      <AlertCircle size={21} className="mt-0.5 shrink-0" />
                      <p className="text-sm">{error}</p>
                    </div>
                  )}

                  {/* SUBMIT */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="donation-button mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-[#C9A45C] px-8 py-4 font-bold text-[#071F38] hover:bg-[#B58B54] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <LoaderCircle size={21} className="animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Submit Donation
                        <ArrowRight size={20} />
                      </>
                    )}
                  </button>

                  <div className="mt-6 flex items-start gap-3 rounded-xl bg-gray-50 p-4">
                    <ShieldCheck
                      size={22}
                      className="shrink-0 text-[#B58B54]"
                    />

                    <p className="text-xs leading-6 text-gray-500">
                      Your donation request will be saved as Pending.
                      Payment is not considered received or verified
                      until the bank transfer has been checked.
                    </p>
                  </div>
                </form>
              </>
            ) : (
              <>
                {/* SUCCESS SECTION */}
                <div className="mb-8 text-center">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                    <CheckCircle size={34} className="text-green-600" />
                  </div>

                  <h2 className="text-2xl font-bold text-[#071F38] md:text-3xl">
                    Donation Request Submitted!
                  </h2>

                  <p className="mt-3 leading-7 text-gray-500">
                    Thank you for your generosity. Use the bank
                    details below to complete your transfer.
                  </p>
                </div>

                {/* TRACKING ID */}
                <div className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-[#0A3D6F]">
                    <Hash size={18} />
                    <p className="text-sm font-bold">
                      Your Donation Tracking ID
                    </p>
                  </div>

                  <p className="break-all text-lg font-bold">
                    {donationResult.trackingId || "Not available"}
                  </p>

                  <p className="mt-2 text-xs text-gray-500">
                    Keep this ID for your donation records.
                  </p>
                </div>

                {/* STATUS */}
                <div className="mb-7 flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <div>
                    <p className="text-sm font-bold text-[#071F38]">
                      Donation Status
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Awaiting payment verification
                    </p>
                  </div>

                  <span className="rounded-full bg-amber-100 px-4 py-2 text-xs font-bold text-amber-800">
                    {donationResult.status || "Pending"}
                  </span>
                </div>

                {/* ACCOUNT DETAILS */}
                <div className="overflow-hidden rounded-2xl border border-gray-200">
                  <div className="flex items-center gap-3 bg-[#071F38] p-5 text-white">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C9A45C]">
                      <Building2 size={24} className="text-[#071F38]" />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold">
                        Bank Transfer Details
                      </h3>

                      <p className="text-xs text-gray-300">
                        FCMB Bank Account
                      </p>
                    </div>
                  </div>

                  <div className="p-5 sm:p-7">
                    <div className="bank-row">
                      <span className="text-sm text-gray-500">
                        Bank Name
                      </span>
                      <strong>
                        {donationResult.bankDetails?.bankName ||
                          BANK_DETAILS.bankName}
                      </strong>
                    </div>

                    <div className="bank-row">
                      <span className="text-sm text-gray-500">
                        Account Name
                      </span>
                      <strong className="text-right">
                        {donationResult.bankDetails?.accountName ||
                          BANK_DETAILS.accountName}
                      </strong>
                    </div>

                    <div className="bank-row">
                      <span className="text-sm text-gray-500">
                        Account Number
                      </span>

                      <div className="flex items-center gap-2">
                        <strong className="text-lg tracking-wider">
                          {donationResult.bankDetails?.accountNumber ||
                            BANK_DETAILS.accountNumber}
                        </strong>

                        <button
                          type="button"
                          onClick={copyAccountNumber}
                          className="rounded-lg bg-[#C9A45C]/15 p-2 transition hover:bg-[#C9A45C]/30"
                          title="Copy account number"
                        >
                          {copied ? (
                            <ClipboardCheck size={19} />
                          ) : (
                            <Copy size={19} />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="bank-row">
                      <span className="text-sm text-gray-500">
                        Donation Amount
                      </span>

                      <strong className="text-lg">
                        ₦{Number(donationResult.amount).toLocaleString("en-NG")}
                      </strong>
                    </div>

                    <div className="bank-row">
                      <span className="text-sm text-gray-500">
                        Purpose
                      </span>
                      <strong>{donationResult.purpose}</strong>
                    </div>

                    <div className="bank-row">
                      <span className="text-sm text-gray-500">
                        Donation ID
                      </span>

                      <span className="break-all text-right text-xs text-gray-600">
                        {donationResult.trackingId}
                      </span>
                    </div>

                    {copied && (
                      <p className="mt-3 text-sm font-semibold text-green-600">
                        Account number copied successfully!
                      </p>
                    )}
                  </div>
                </div>

                {/* WHATSAPP */}
                <div className="mt-7 rounded-2xl bg-[#F7F8FA] p-5 sm:p-7">
                  <h3 className="mb-3 text-lg font-bold">
                    Send Your Payment Proof
                  </h3>

                  <p className="mb-5 text-sm leading-7 text-gray-600">
                    After completing your bank transfer, open WhatsApp
                    using the button below. Your donation details will
                    be included in the message. Attach your payment
                    receipt manually before sending.
                  </p>

                  <button
                    type="button"
                    onClick={sendPaymentProof}
                    className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#25D366] px-6 py-4 font-bold text-white transition hover:bg-[#1EBE5D]"
                  >
                    <MessageCircle size={22} />
                    Send Payment Proof on WhatsApp
                  </button>
                </div>

                {/* MY DONATIONS */}
                <button
                  type="button"
                  onClick={() => navigate("/my-donations")}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0A3D6F] px-6 py-4 font-bold text-white transition hover:bg-[#071F38]"
                >
                  <Heart size={19} />
                  View My Donations
                </button>

                {/* NEW DONATION */}
                <button
                  type="button"
                  onClick={() => {
                    setDonationResult(null);
                    setError("");
                    setCopied(false);
                    setFormData({ ...INITIAL_FORM });

                    window.scrollTo({
                      top: document.getElementById("donate")?.offsetTop || 0,
                      behavior: "smooth",
                    });
                  }}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 py-3 font-semibold text-[#071F38] transition hover:bg-gray-50"
                >
                  <ArrowLeft size={18} />
                  Make Another Donation
                </button>

                <p className="mt-6 text-center text-xs leading-6 text-gray-400">
                  Your donation remains Pending until the bank
                  transfer has been verified by the team.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#071F38] px-5 py-8 text-center">
        <div className="mb-3 flex items-center justify-center gap-2 text-[#C9A45C]">
          <Heart size={19} />
          <span className="font-bold tracking-wide">
            ETechCore Solution
          </span>
        </div>

        <p className="text-xs text-gray-400">
          Building with Faith. Growing with Purpose.
        </p>

        <p className="mt-3 text-xs text-gray-500">
          © {new Date().getFullYear()} ETechCore Solution. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
