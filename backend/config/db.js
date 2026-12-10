import mongoose from "mongoose";

let dbConnected = false;

export const isDbConnected = () => dbConnected && mongoose.connection.readyState === 1;

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri || uri === "your_mongodb_connection_string") {
    console.warn("MONGODB_URI not configured. Running with in-memory fallback store.");
    dbConnected = false;
    return false;
  }

  try {
    const connection = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 15000,
    });
    dbConnected = true;
    console.log("MongoDB Connected:", connection.connection.host);
    return true;
  } catch (error) {
    dbConnected = false;
    console.warn("MongoDB Connection Failed (using in-memory fallback):", error.message);
    return false;
  }
};

mongoose.connection.on("disconnected", () => {
  dbConnected = false;
});

mongoose.connection.on("connected", () => {
  dbConnected = true;
});

export default connectDB;
