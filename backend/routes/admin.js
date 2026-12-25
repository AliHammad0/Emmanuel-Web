import express from "express";

import {
  adminLogin,
  getAdminProfile,
  changeAdminPassword,
  getDashboardStats,
} from "../controllers/admin.js";

import adminAuth from "../middleware/adminAuth.js";

const adminRoutes = express.Router();

// Public route
adminRoutes.post("/login", adminLogin);

// Protected routes
adminRoutes.get("/profile", adminAuth, getAdminProfile);
adminRoutes.put("/change-password", adminAuth, changeAdminPassword);
adminRoutes.get("/dashboard", adminAuth, getDashboardStats);

export default adminRoutes;