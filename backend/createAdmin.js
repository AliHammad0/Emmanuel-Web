
import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import Admin from "./model/admin.js";
import connectDB from "./config/DBconfig.js";
import * as config from "./config/config.js";

dotenv.config();

const createAdmin = async () => {
  try {
    await connectDB();

    const {
      ADMIN_NAME,
      ADMIN_EMAIL,
      ADMIN_PASSWORD,
    } = config;

    if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error("Admin credentials missing in config.js");
    }

    if (ADMIN_PASSWORD.length < 8) {
      throw new Error("Password must be at least 8 characters");
    }

    const email = ADMIN_EMAIL.trim().toLowerCase();

    const hashedPassword = await bcrypt.hash(
      ADMIN_PASSWORD,
      12
    );

    const admin = await Admin.findOneAndUpdate(
      { email },
      {
        $set: {
          name: ADMIN_NAME,
          email,
          password: hashedPassword,
          role: "admin",
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    console.log("Admin created/updated successfully!");
    console.log("Admin Email:", admin.email);

  } catch (error) {
    console.error("Admin creation error:", error.message);
    process.exitCode = 1;

  } finally {
    await mongoose.disconnect().catch(() => {});
  }
};

createAdmin();
