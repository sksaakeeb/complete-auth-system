import mongoose from "mongoose";

/**
 * Establishes a connection to the MongoDB database
 * using the connection string from environment variables
 */
export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.log("Error connecting to MongoDB", error);
    process.exit(1);
  }
};
