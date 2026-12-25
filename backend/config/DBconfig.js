
import mongoose from "mongoose";
import dns from "node:dns";
import { MONGO } from "./config.js";

// Google DNS
dns.setServers([
  "8.8.8.8",
  "8.8.4.4",
]);

const connectDB = async () => {
  try {
    if (!MONGO) {
      throw new Error(
        "MONGO URL missing. Check backend/.env file and MONGO variable."
      );
    }

    const conn = await mongoose.connect(MONGO, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log(
      `MongoDB Connected Successfully: ${conn.connection.host}`
    );
  } catch (error) {
    console.error("MongoDB Connection Error:", error.message);
    process.exit(1);
  }
};

export default connectDB;
