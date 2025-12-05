import mongoose from "mongoose";

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      console.log("💥 Mongo URI not found!");
    }
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected!");
  } catch (error) {
    console.log("❌ MongoDB connection error:", error);
  }
};

export default connectDB;
