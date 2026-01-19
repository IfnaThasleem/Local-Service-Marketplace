import express from "express";
import Settings from "../models/Settings.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

// Protect all routes below
router.use(protect);

// ==========================
// GET all settings
// ==========================
router.get("/", async (req, res) => {
  try {
    const settings = await Settings.find();
    res.json(settings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ==========================
// UPDATE a setting by key
// ==========================
router.put("/:key", authorize("admin"), async (req, res) => {
  try {
    const { value } = req.body;
    const setting = await Settings.findOneAndUpdate(
      { key: req.params.key },
      { value },
      { new: true, upsert: false } // upsert false: only existing keys
    );

    if (!setting) return res.status(404).json({ message: "Setting not found" });

    res.json(setting);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
