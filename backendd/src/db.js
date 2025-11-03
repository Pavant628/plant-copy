import mongoose from "mongoose";

export async function connectDB() {
  const mongoUrl =
    process.env.MONGO_URL 

  try {
    await mongoose.connect(mongoUrl, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000,
    });
    console.log("✅ MongoDB Atlas connected successfully!");
    return true;
  } catch (e) {
    console.error("❌ MongoDB connection error:", e.message);
    return false;
  }
}
