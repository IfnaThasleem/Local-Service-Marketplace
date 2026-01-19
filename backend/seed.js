import mongoose from "mongoose";
import dotenv from "dotenv";
import Customr from "./models/Customr.js";
import Vendor from "./models/Vendor.js";
import Disputes from "./models/Disputes.js";
import Job from "./models/Job.js";

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for seeding...");

    // Clear existing data
    await Customr.deleteMany();
    await Vendor.deleteMany();
    await Disputes.deleteMany();
    await Job.deleteMany();

    // Seed Customers
    const customers = await Customr.insertMany([
      { name: "Alice", email: "alice@example.com", status: "active" },
      { name: "Bob", email: "bob@example.com", status: "inactive" },
      { name: "Charlie", email: "charlie@example.com", status: "active" },
    ]);

    // Seed Vendors
    const vendors = await Vendor.insertMany([
      { name: "Vendor A", email: "vendorA@example.com", status: "active" },
      { name: "Vendor B", email: "vendorB@example.com", status: "active" },
    ]);

    // Seed Disputes
    const disputes = await Disputes.insertMany([
      { title: "Payment issue", customer: customers[0]._id, vendor: vendors[0]._id, status: "open" },
      { title: "Late delivery", customer: customers[1]._id, vendor: vendors[1]._id, status: "resolved" },
    ]);

    // Seed Jobs
    const jobs = await Job.insertMany([
      { title: "Fix sink", customer: customers[0]._id, vendor: vendors[0]._id, amount: 100, status: "pending" },
      { title: "Install fan", customer: customers[1]._id, vendor: vendors[1]._id, amount: 120, status: "completed" },
    ]);

    console.log("Seeding completed!");
    process.exit();
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
};

seedData();
