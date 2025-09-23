import mongoose from "mongoose";
import User from "../../models/User.js";

let isConnected = false;

async function connectToDatabase() {
  if (isConnected) return;
  await mongoose.connect(process.env.MONGO_URI);
  isConnected = true;
}

export default async function handler(req, res) {
  await connectToDatabase();

  const { id } = req.query;

  if (req.method === "GET") {
    try {
      const user = await User.findById(id);
      if (!user) {
        return res
          .status(404)
          .json({ success: false, error: "User not found" });
      }
      return res.status(200).json({ success: true, user });
    } catch {
      return res.status(500).json({ success: false, error: "Invalid ID" });
    }
  }

  return res.status(405).json({ success: false, error: "Method not allowed" });
}
