import mongoose from "mongoose";
const uri = process.env.MONGODB_URI as string;
if (!uri) throw new Error("MONGODB_URI missing");

export async function connectDB() {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  await mongoose.connect(uri, { dbName: "mailgo" });
  return mongoose.connection;
}
