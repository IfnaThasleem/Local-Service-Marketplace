import express from "express";
import Customer from "../models/Customr.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// Only admin can view all users
router.get("/", protect, authorize("admin"), async (req, res) => {
  try {
    const customers = await Customer.find({ role: "customer" }); // filter by role
    const technicians = await Customer.find({ role: "technician" }); // if needed
    res.json({ customers, technicians });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update user status
router.put("/:id/status", protect, authorize("admin"), async (req, res) => {
  try {
    const { status } = req.body;
    const user = await Customer.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
