
import express from "express";

import {
  createDonation,
  getDonationStatus,
  getMyDonations,
  getAllDonations,
  updateDonationStatus,
  deleteDonation,
} from "../controllers/donationController.js";

import donationAdminAuth from "../middleware/donationAdminAuth.js";
import userAuth from "../middleware/userAuth.js";

const donationRoutes = express.Router();

// Logged-in user donation routes
donationRoutes.post("/", userAuth, createDonation);
donationRoutes.get("/my", userAuth, getMyDonations);

// Public tracking route
donationRoutes.get("/track/:trackingId", getDonationStatus);

// Admin protected routes
donationRoutes.get("/", donationAdminAuth, getAllDonations);

donationRoutes.patch(
  "/:id/status",
  donationAdminAuth,
  updateDonationStatus
);

donationRoutes.delete(
  "/:id",
  donationAdminAuth,
  deleteDonation
);

export default donationRoutes;
