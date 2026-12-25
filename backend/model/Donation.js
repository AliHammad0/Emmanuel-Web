
import mongoose from "mongoose";

const donationSchema = new mongoose.Schema(
  {
    // Unique Donation Tracking ID
    trackingId: {
      type: String,
      unique: true,
      sparse: true,
      index: true,
      trim: true,
    },

    // Link Donation With User Account
    donor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      index: true,
      default: null,
    },

    // Donor Information
    donorName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      maxlength: 150,
    },

    phone: {
      type: String,
      trim: true,
      default: "",
      maxlength: 30,
    },

    // Donation Amount
    amount: {
      type: Number,
      required: true,
      min: [1, "Donation amount must be greater than zero"],
    },

    currency: {
      type: String,
      enum: ["NGN", "USD", "GBP"],
      default: "NGN",
    },

    // Donation Purpose
    purpose: {
      type: String,
      enum: [
        "Tithe",
        "Offering",
        "Mission Support",
        "Seed",
        "Other",
      ],
      required: true,
    },

    // Prayer Request
    prayerRequest: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: "",
    },

    // Optional Message
    message: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: "",
    },

    // Payment Information
    paymentMethod: {
      type: String,
      enum: ["Bank Transfer", "Paystack", ""],
      default: "Bank Transfer",
    },

    transactionReference: {
      type: String,
      trim: true,
      default: "",
    },

    // Donation Status
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Rejected"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

// Avoid model overwrite errors during development
const Donation =
  mongoose.models.Donation ||
  mongoose.model("Donation", donationSchema);

export default Donation;
