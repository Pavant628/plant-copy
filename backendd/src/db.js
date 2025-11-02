import mongoose from 'mongoose';

export async function connectDB() {
  const mongoUrl = process.env.MONGO_URL || 'mongodb://localhost:27017';
  const dbName = process.env.DB_NAME || 'plant_disease_db';
  const full = `${mongoUrl}/${dbName}`;
  try {
    await mongoose.connect(full, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log('MongoDB connected:', full);
    return true;
  } catch (e) {
    console.error('MongoDB connection error:', e.message);
    return false;
  }
}
