import mongoose from "mongoose";
import User from "../models/User.js";

let isConnected = false;

// Reusable DB connection
async function connectToDatabase() {
  if (isConnected) return;
  await mongoose.connect(process.env.MONGO_URI);
  isConnected = true;
}

export default async function handler(req, res) {
  await connectToDatabase();

  if (req.method === "POST") {
    try {
      const user = new User(req.body);
      await user.save();
      return res.status(201).json({ success: true, user });
    } catch (err) {
      return res.status(400).json({ success: false, error: err.message });
    }
  }

  return res.status(405).json({ success: false, error: "Method not allowed" });
}
