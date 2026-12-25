
import jwt from "jsonwebtoken";
import User from "../model/users.js";
import * as config from "../config/config.js";

const userAuth = async (req, res, next) => {
  try {
    // 1. Check JWT secret
    if (!config.SECRET_KEY) {
      console.error("USER AUTH ERROR: SECRET_KEY is missing.");

      return res.status(500).json({
        success: false,
        message: "Authentication configuration error.",
      });
    }

    // 2. Check Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication token is missing. Please login.",
      });
    }

    // 3. Extract token
    const token = authHeader.substring(7).trim();

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication token is empty.",
      });
    }

    // 4. Verify token
    let decoded;

    try {
      decoded = jwt.verify(token, config.SECRET_KEY);
    } catch (error) {
      console.error("JWT VERIFICATION ERROR:", error.name);

      if (error.name === "TokenExpiredError") {
        return res.status(401).json({
          success: false,
          message: "Your login session has expired. Please login again.",
        });
      }

      return res.status(401).json({
        success: false,
        message: "Invalid authentication token. Please login again.",
      });
    }

    // 5. Check decoded user ID
    if (!decoded?.id) {
      return res.status(401).json({
        success: false,
        message: "Invalid user information in authentication token.",
      });
    }

    // 6. Find user
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User account not found.",
      });
    }

    // 7. Check account status
    if (user.isActive === false) {
      return res.status(403).json({
        success: false,
        message: "Your account is disabled.",
      });
    }

    // 8. Attach user
    req.user = user;

    next();
  } catch (error) {
    console.error("USER AUTH MIDDLEWARE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Authentication failed due to a server error.",
    });
  }
};

export default userAuth;
