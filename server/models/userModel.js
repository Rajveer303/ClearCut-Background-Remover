import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    clerkId: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
    },
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    photo: {
      type: String,
    },
    creditBalance: {
      type: Number,
      default: 5, // 👈 new users get free credits
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
