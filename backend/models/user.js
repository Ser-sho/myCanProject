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

    fullName: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["admin", "doctor", "user"],
      default: "user",
    },
  },
  { timestamps: true }
);

export default mongoose.models.user || mongoose.model("user", userSchema);