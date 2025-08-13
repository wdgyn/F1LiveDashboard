import mongoose from "mongoose";

const MessageSchema = new mongoose.Schema({
  username: String,
  message: String,
  timestamp: {
    type: Date,
    default: Date.now,
    expires: 21600, // 6 hours in seconds (6 × 60 × 60)
  },
});

export const Message = mongoose.model("Message", MessageSchema);
