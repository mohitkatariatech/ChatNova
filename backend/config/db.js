import mongoose from "mongoose";

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL)  // ✅ await lagao
    console.log("database connected")
  } catch (error) {
    console.log("db error:", error.message)          // ✅ actual error dekho                                // optional: app band kar do
  }
}

export default connectDb
