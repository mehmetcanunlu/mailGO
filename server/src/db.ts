import mongoose from "mongoose";
const uri = process.env.MONGODB_URI as string;
if (!uri) throw new Error("MONGODB_URI missing");

export async function connectDB() {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  
  try {
    await mongoose.connect(uri, { 
      dbName: "mailgo",
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    return mongoose.connection;
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    throw error;
  }
}
