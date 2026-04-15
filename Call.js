import mongoose from "mongoose";

const callSchema = new mongoose.Schema({
  number: String,
  status: { type: String, default: "pending" }
}, { timestamps: true });

export default mongoose.model("Call", callSchema);
