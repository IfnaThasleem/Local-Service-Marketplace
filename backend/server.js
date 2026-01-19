import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

// Routes
import customerRoutes from "./routes/customers.js";
import vendorRoutes from "./routes/vendors.js";
import disputeRoutes from "./routes/disputes.js";
import jobRoutes from "./routes/jobs.js";
import metricRoutes from "./routes/metrics.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/vendors", vendorRoutes);
app.use("/api/disputes", disputeRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/metrics", metricRoutes);

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection error:", err.message));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
