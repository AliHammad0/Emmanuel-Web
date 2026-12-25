
import jwt from "jsonwebtoken";
import User from "../model/users.js";
import * as config from "../config/config.js";

const adminAuth = async (req, res, next) => {
  try {
    // Check authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication required. Please login first.",
      });
    }

    // Extract token
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication token is missing.",
      });
    }

    // Verify token
    const decoded = jwt.verify(token, config.SECRET_KEY);

    // Find user
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Admin account not found.",
      });
    }

    // Check account status
    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: "Your account is disabled. Contact support.",
      });
    }

    // Admin permission check
    if (user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin access denied. You do not have permission.",
      });
    }

    // Attach authenticated admin
    req.admin = user;
    req.user = user;

    next();

  } catch (error) {
    console.error("Admin Authentication Error:", error.message);

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Your session has expired. Please login again.",
      });
    }

    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        success: false,
        message: "Invalid authentication token.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Authentication failed. Please try again.",
    });
  }
};

export default adminAuth;
