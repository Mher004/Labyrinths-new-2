import mongoose from "mongoose";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    console.log("MongoDB already connected");
    return mongoose.connection;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI!);
    console.log("MongoDB connected successfully");

    const db = mongoose.connection;

    // Listen for connection errors
    db.on("error", (error) => {
      console.error("MongoDB connection error:", error);
    });

    // Log disconnection
    db.on("disconnected", () => {
      console.warn("MongoDB disconnected");
    });

    return db;
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1); // Exit process if connection fails
  }
};

export default connectDB;
