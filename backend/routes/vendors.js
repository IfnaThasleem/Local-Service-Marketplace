// backend/routes/vendors.js
import express from "express";
import Vendor from "../models/Vendor.js";

const router = express.Router();

// Get all vendors
router.get("/", async (req, res) => {
  try {
    const vendors = await Vendor.find();
    res.json(vendors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update status or verification
router.put("/:id/status", async (req, res) => {
  try {
    const { status, verified } = req.body; // allow updating verified too
    const updateData = {};
    if (status) updateData.status = status;
    if (verified !== undefined) updateData.verified = verified;

    const vendor = await Vendor.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(vendor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
