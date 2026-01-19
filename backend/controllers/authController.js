const User = require("../models/User");
const Technician = require("../models/Technician");
const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// Customer Register
exports.registerCustomer = async (req, res) => {
  const { fullName, email, password } = req.body;
  try {
    let existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ fullName, email, password: hashedPassword });
    await newUser.save();

    const token = generateToken(newUser._id, "customer");
    res.status(201).json({ token, role: "customer" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Customer Login
exports.loginCustomer = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = generateToken(user._id, "customer");
    res.status(200).json({ token, role: "customer" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Technician Register
exports.registerTechnician = async (req, res) => {
  const { fullName, email, password, profession } = req.body;
  try {
    let existingTech = await Technician.findOne({ email });
    if (existingTech) return res.status(400).json({ message: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newTech = new Technician({ fullName, email, password: hashedPassword, profession });
    await newTech.save();

    const token = generateToken(newTech._id, "technician");
    res.status(201).json({ token, role: "technician" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Technician Login
exports.loginTechnician = async (req, res) => {
  const { email, password } = req.body;
  try {
    const tech = await Technician.findOne({ email });
    if (!tech) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, tech.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = generateToken(tech._id, "technician");
    res.status(200).json({ token, role: "technician" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin Login
exports.loginAdmin = async (req, res) => {
  const { email, password } = req.body;
  try {
    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = generateToken(admin._id, "admin");
    res.status(200).json({ token, role: "admin" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
