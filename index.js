// Import core and third-party dependencies
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";

// Import internal modules
import { connectDB } from "./db/connectDB.js";
import authRoutes from "./routes/auth.route.js";

dotenv.config(); // Load environment variables from .env file

const app = express(); // Initialize Express application

app.use(express.json()); // Parse incoming JSON payloads
app.use(cookieParser()); // Parse cookies from incoming requests

// Enable CORS to allow requests from frontend
app.use(
  cors({
    origin: process.env.CLIENT_URL, // Frontend URL
    credentials: true,
  })
);

const PORT = process.env.PORT || 5000; // Define server port

// Register authentication routes
app.use("/api/auth", authRoutes);

// Start server and connect to database
app.listen(PORT, () => {
  connectDB();
  console.log(`Server is running on port: ${PORT}`);
});
