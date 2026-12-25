
import jwt from "jsonwebtoken";
import User from "../model/users.js";
import * as config from "../config/config.js";

const donationAdminAuth = async (req, res, next) => {
  try {
    // Same key used in authController.js
    const JWT_SECRET = config.SECRET_KEY;

    if (!JWT_SECRET) {
      console.error("SECRET_KEY is missing in config.js");

      return res.status(500).json({
        success: false,
        message: "Authentication configuration error.",
      });
    }

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication required. Please login first.",
      });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication token is missing.",
      });
    }

    // Verify with the same SECRET_KEY used during login
    const decoded = jwt.verify(token, JWT_SECRET);

    const userId = decoded.id || decoded._id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Invalid authentication token.",
      });
    }

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found.",
      });
    }

    if (user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin access required.",
      });
    }

    req.user = user;

    return next();

  } catch (error) {
    console.error("Donation Admin Auth Error:", error.message);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired token.",
    });
  }
};

export default donationAdminAuth;
