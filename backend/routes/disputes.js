// backend/routes/disputes.js
import express from "express";
import Dispute from "../models/Disputes.js";

const router = express.Router();

// Get all disputes
router.get("/", async (req, res) => {
  try {
    const disputes = await Dispute.find().populate("jobId");
    res.json(disputes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update dispute status
router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const dispute = await Dispute.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.json(dispute);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
