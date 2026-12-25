
import mongoose from "mongoose";
import dns from "node:dns";
import { MONGO } from "./config.js";

dns.setServers([
  "8.8.8.8",
  "8.8.4.4",
]);

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (!MONGO) {
    throw new Error("MONGO environment variable is missing");
  }

  await mongoose.connect(MONGO, {
    serverSelectionTimeoutMS: 10000,
  });

  console.log(
    `MongoDB Connected: ${mongoose.connection.host}`
  );
};

export default connectDB;
