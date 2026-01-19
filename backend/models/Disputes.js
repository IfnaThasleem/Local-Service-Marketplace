import mongoose from "mongoose";

const disputesSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customr",
      required: true,
    },
    vendor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor",
      required: true,
    },
    status: {
      type: String,
      enum: ["open", "resolved", "closed"],
      default: "open",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Disputes", disputesSchema);
