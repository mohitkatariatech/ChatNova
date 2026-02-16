import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
  },

  userName: {
    type: String,
    required: true,
    unique: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String,
    required: true,
  },

  image: {
    type: String,
    default: "",
  },

  // ✅ OTP fields
  resetOtp: {
    type: String,
    default: null,
  },

  OtpExpires: {
    type: Date,
    default: null,
  },

  isOtpVerified: {
    type: Boolean,
    default: false,
  },

}, { timestamps: true });

const User = mongoose.model("User", userSchema);
export default User;
