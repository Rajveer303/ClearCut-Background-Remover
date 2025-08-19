import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  clerkId: { type: String, required: true, unique: true },
  email: String,
  firstName: String,
  lastName: String,
  photo: String,
  creditBalance: { type: Number, default: 5 }
});

const userModel = mongoose.models.user || mongoose.model("user", userSchema);

export default userModel;
