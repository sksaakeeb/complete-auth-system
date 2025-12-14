import bcryptjs from "bcryptjs";
import crypto from "crypto";

import { User } from "../models/user.model.js";
import { generateTokenAndSetCookie } from "../utils/generateTokenAndSetCookie.js";
import {
  sendResetPasswordEmail,
  sendResetPasswordSuccessEmail,
  sendVerificationEmail,
  sendWelcomeEmail,
} from "../configs/email.js";

/**
 * Register a new user
 * - Validates input
 * - Hashes password
 * - Generates email verification token
 * - Saves user and sends verification email
 */
export const register = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    if (!name || !email || !password) {
      throw new Error("All fields are required");
    }

    const userAlreadyExists = await User.findOne({ email });
    if (userAlreadyExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcryptjs.hash(password, 10);

    // Generate email verification token (6-digit code)
    const verificationToken = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    const user = new User({
      name,
      email,
      password: hashedPassword,
      verificationToken,
      verificationTokenExpiresAt: Date.now() + 24 * 60 * 60 * 1000, // 24 Hours
    });

    await user.save();

    // Generate JWT and set it as cookie
    generateTokenAndSetCookie(res, user._id);

    // Send verification email
    await sendVerificationEmail(user.email, verificationToken);

    res.status(201).json({
      success: true,
      message: "User created successfully",
      user: {
        ...user._doc,
        password: undefined,
      },
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

/**
 * Verify user's email using verification code
 */
export const verifyEmail = async (req, res) => {
  const { code } = req.body;

  if (!code) {
    return res.status(400).json({ message: "Verification code is required" });
  }

  try {
    // Find user with valid and unexpired verification token
    const user = await User.findOne({
      verificationToken: code,
      verificationTokenExpiresAt: { $gt: Date.now() },
    });

    if (!user) {
      return res
        .status(400)
        .json({ message: "Invalid or expired verification code" });
    }

    user.isVerified = true; // Mark email as verified
    user.verificationToken = undefined;
    user.verificationTokenExpiresAt = undefined;

    await user.save();

    // Send welcome email
    await sendWelcomeEmail(user.email, user.name);

    return res.status(200).json({ message: "Email verified successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

/**
 * Authenticate user and create login session
 */
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Compare provided password with stored hash
    const isPasswordValid = await bcryptjs.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Generate JWT and set cookie
    generateTokenAndSetCookie(res, user._id);

    // Update last login timestamp
    user.lastLogin = new Date();
    await user.save();

    return res.status(200).json({ message: "Logged in successfully" });
  } catch (error) {
    return res.status(400).json({ message: "Internal server eerror" });
  }
};

/**
 * Logout user by clearing authentication cookie
 */
export const logout = async (req, res) => {
  res.clearCookie("token");
  return res.status(200).json({ message: "Logout successfully" });
};

/**
 * Initiate password reset process
 * - Generates reset token
 * - Sends reset email with link
 */
export const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const resetPasswordToken = crypto.randomBytes(32).toString("hex"); // Generate secure password reset token
    const resetPasswordExpiresAt = Date.now() + 1 * 60 * 60 * 1000; // 1 Hour

    user.resetPasswordToken = resetPasswordToken;
    user.resetPasswordExpiresAt = resetPasswordExpiresAt;

    await user.save();

    // Send password reset email
    sendResetPasswordEmail(
      user.email,
      `${process.env.CLIENT_URL}/reset-password/${resetPasswordToken}`
    );

    return res
      .status(400)
      .json({ message: "Password reset email send successfully" });
  } catch (error) {
    return res.status(400).json({ message: "Internal server error" });
  }
};

/**
 * Reset user password using valid reset token
 */
export const resetPassword = async (req, res) => {
  const { password } = req.body;
  const { token } = req.params;

  try {
    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpiresAt: { $gt: Date.now() },
    });
    if (!user) {
      return res.status(400).json({ message: "Invalid or expired token" });
    }

    // Hash new password
    const hashedPassword = await bcryptjs.hash(password, 10);

    // Update password and clear reset token
    user.password = hashedPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpiresAt = undefined;

    await user.save();

    // Send password reset success email
    await sendResetPasswordSuccessEmail(user.email);

    return res.status(200).json({ message: "Password reset successfully" });
  } catch (error) {
    return res.status(400).json({ message: "Internal server error" });
  }
};

/**
 * Check authenticated user session
 */
export const checkAuth = async (req, res) => {
  try {
    // Retrieve authenticated user details
    const user = await User.findById(req.userId).select("-password");
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    return res.status(200).json({ success: true, user });
  } catch (error) {
    return res.status(400).json({ message: "Internal server error" });
  }
};
