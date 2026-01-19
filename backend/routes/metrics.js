// backend/routes/metrics.js
import express from "express";
import Customer from "../models/Customr.js";
import Vendor from "../models/Vendor.js";
import Job from "../models/Job.js";
import Dispute from "../models/Disputes.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const customerCount = await Customer.countDocuments();
    const vendorCount = await Vendor.countDocuments();
    const jobCount = await Job.countDocuments();
    const disputeCount = await Dispute.countDocuments();

    res.json({
      customerCount,
      vendorCount,
      jobCount,
      disputeCount,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
