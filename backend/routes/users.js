
import express from "express";

import {
  signup,
  login,
  googleLogin,
  getProfile,
  updateProfile,
  changePassword,
  forgotPassword,
  resetPassword,
} from "../controllers/users.js";

import userAuth from "../middleware/userAuth.js";

const userRoutes = express.Router();

// ========================================
// PUBLIC AUTHENTICATION ROUTES
// ========================================

// Register new user
userRoutes.post("/signup", signup);

// Login with email and password
userRoutes.post("/login", login);

// Login with Google
userRoutes.post("/google", googleLogin);


// ========================================
// FORGOT & RESET PASSWORD ROUTES
// ========================================

// Request password reset email
userRoutes.post("/forgot-password", forgotPassword);

// Reset password using email token
userRoutes.put("/reset-password/:token", resetPassword);


// ========================================
// PROTECTED USER PROFILE ROUTES
// ========================================

// Get logged-in user profile
userRoutes.get("/profile", userAuth, getProfile);

// Update logged-in user profile
userRoutes.put("/profile", userAuth, updateProfile);

// Change password while logged in
userRoutes.put("/change-password", userAuth, changePassword);


export default userRoutes;
