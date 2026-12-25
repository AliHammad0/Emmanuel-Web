
import crypto from "crypto";
import Donation from "../model/Donation.js";

// CREATE DONATION
export const createDonation = async (req, res) => {
  try {
    const {
      donorName,
      fullName,
      email,
      phone,
      amount,
      currency,
      purpose,
      prayerRequest,
      message,
      paymentMethod,
      transactionReference,
    } = req.body || {};

    const name = String(donorName || fullName || "").trim();
    const donorEmail = String(email || "").trim().toLowerCase();
    const donationAmount = Number(amount);

    if (!name || !donorEmail || amount === undefined || amount === null || amount === "" || !purpose) {
      return res.status(400).json({
        success: false,
        message: "Name, email, amount and purpose are required.",
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donorEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    if (!Number.isFinite(donationAmount) || donationAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid donation amount.",
      });
    }

    const selectedCurrency = currency || "NGN";

    if (!["NGN", "USD", "GBP"].includes(selectedCurrency)) {
      return res.status(400).json({
        success: false,
        message: "Invalid currency.",
      });
    }

    const validPurposes = [
      "Tithe",
      "Offering",
      "Mission Support",
      "Seed",
      "Other",
    ];

    if (!validPurposes.includes(purpose)) {
      return res.status(400).json({
        success: false,
        message: "Invalid donation purpose.",
      });
    }

    if (!req.user?._id) {
      return res.status(401).json({
        success: false,
        message: "Please login before submitting a donation.",
      });
    }

    const trackingId = `DON-${crypto
      .randomBytes(6)
      .toString("hex")
      .toUpperCase()}`;

    const donation = await Donation.create({
      trackingId,
      donor: req.user._id,
      donorName: name,
      email: donorEmail,
      phone: String(phone || "").trim(),
      amount: donationAmount,
      currency: selectedCurrency,
      purpose,
      prayerRequest: String(prayerRequest || "").trim(),
      message: String(message || prayerRequest || "").trim(),
      paymentMethod: paymentMethod || "Bank Transfer",
      transactionReference: String(transactionReference || "").trim(),
      status: "Pending",
    });

    return res.status(201).json({
      success: true,
      message: "Donation submitted successfully.",
      donation,
      bankDetails: {
        bankName: "FCMB",
        accountNumber: "1039275460",
        accountName: "Emmanuel Chidebere Joseph",
      },
    });
  } catch (error) {
    console.error("========== CREATE DONATION ERROR ==========");
    console.error("Name:", error.name);
    console.error("Message:", error.message);
    console.error("Code:", error.code);
    console.error("Stack:", error.stack);
    console.error("============================================");

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to submit donation.",
    });
  }
};

// GET LOGGED-IN USER DONATIONS
export const getMyDonations = async (req, res) => {
  try {
    const donations = await Donation.find({
      donor: req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      donations,
      total: donations.length,
      confirmedCount: donations.filter(
        (item) => item.status === "Confirmed"
      ).length,
      pendingCount: donations.filter(
        (item) => item.status === "Pending"
      ).length,
      rejectedCount: donations.filter(
        (item) => item.status === "Rejected"
      ).length,
    });
  } catch (error) {
    console.error("My Donations Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch your donations.",
    });
  }
};

// TRACK DONATION
export const getDonationStatus = async (req, res) => {
  try {
    const trackingId = req.params.trackingId?.trim().toUpperCase();

    const donation = await Donation.findOne({ trackingId }).select(
      "trackingId donorName amount currency purpose status createdAt updatedAt"
    );

    if (!donation) {
      return res.status(404).json({
        success: false,
        message: "Donation not found.",
      });
    }

    return res.status(200).json({
      success: true,
      donation,
    });
  } catch (error) {
    console.error("Donation Tracking Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to check donation status.",
    });
  }
};

// ADMIN: GET ALL DONATIONS
export const getAllDonations = async (req, res) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      donations,
      total: donations.length,
      pendingCount: donations.filter(
        (item) => item.status === "Pending"
      ).length,
      confirmedCount: donations.filter(
        (item) => item.status === "Confirmed"
      ).length,
      rejectedCount: donations.filter(
        (item) => item.status === "Rejected"
      ).length,
    });
  } catch (error) {
    console.error("Get Donations Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch donations.",
    });
  }
};

// ADMIN: UPDATE DONATION STATUS
export const updateDonationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Pending", "Confirmed", "Rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid donation status.",
      });
    }

    const donation = await Donation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!donation) {
      return res.status(404).json({
        success: false,
        message: "Donation not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: `Donation ${status.toLowerCase()} successfully.`,
      donation,
    });
  } catch (error) {
    console.error("Update Donation Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update donation status.",
    });
  }
};

// ADMIN: DELETE DONATION
export const deleteDonation = async (req, res) => {
  try {
    const donation = await Donation.findByIdAndDelete(req.params.id);

    if (!donation) {
      return res.status(404).json({
        success: false,
        message: "Donation not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Donation deleted successfully.",
    });
  } catch (error) {
    console.error("Delete Donation Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete donation.",
    });
  }
};
