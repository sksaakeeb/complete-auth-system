import express from "express";

// Import authentication controllers
import {
  login,
  logout,
  register,
  verifyEmail,
  forgotPassword,
  resetPassword,
  checkAuth,
} from "../controllers/auth.controller.js";

// Middleware to protect authenticated routes
import { verifyToken } from "../middlewares/verifyToken.js";

// Initialize router instance
const router = express.Router();

/**
 * Check if the user is authenticated
 * Protected route – requires valid JWT
 */
router.get("/check-auth", verifyToken, checkAuth);

// User registration & authentication routes
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

// Email verification & password recovery routes
router.post("/verify-email", verifyEmail);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

export default router;
