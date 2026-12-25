
import express from "express";
import morgan from "morgan";
import cors from "cors";

import * as config from "./config/config.js";
import connectDB from "./config/DBconfig.js";

import userRoutes from "./routes/users.js";
import blogRoutes from "./routes/blog.js";
import uploadRoutes from "./routes/upload.js";
import contactRoutes from "./routes/contact.js";
import adminRoutes from "./routes/admin.js";
import donationRoutes from "./routes/donationRoutes.js";

const app = express();
const port = config.PORT || 8080;

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      config.CLIENT_URL
    ].filter(Boolean),
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

// Connect database before handling API requests
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("Database Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

// Routes
app.use("/api/auth", userRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/donations", donationRoutes);

// Home route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "ETechCore Solution API is running",
  });
});

// 404 route
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Local server only
if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

export default app;
