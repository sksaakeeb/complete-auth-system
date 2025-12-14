import { transporter } from "./mail.config.js";
import {
  otpEmail,
  welcomeEmail,
  resetPasswordEmail,
  passwordResetSuccessEmail,
} from "./emailTemplate.js";

// Define your app name once here
const COMPANY_NAME = "COMPANY_NAME";
const BASE_URL = ""; // Replace with your actual frontend URL

// 1. Send OTP Verification
export const sendVerificationEmail = async (email, verificationToken) => {
  try {
    const emailHtml = otpEmail(verificationToken, COMPANY_NAME);

    const info = await transporter.sendMail({
      from: `"Security" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Verify your email",
      html: emailHtml,
    });

    console.log("Verification email sent:", info.messageId);
    return true;
  } catch (error) {
    console.error("Email sending failed:", error);
    return false;
  }
};

// 2. Send Welcome Email
export const sendWelcomeEmail = async (email, name) => {
  try {
    const dashboardUrl = `${BASE_URL}/dashboard`;
    const emailHtml = welcomeEmail(name, dashboardUrl, COMPANY_NAME);

    const info = await transporter.sendMail({
      from: `"Team ${COMPANY_NAME}" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `Welcome to ${COMPANY_NAME}`,
      html: emailHtml,
    });

    console.log("Welcome email sent:", info.messageId);
    return true;
  } catch (error) {
    console.error("Email sending failed:", error);
    return false;
  }
};

// 3. Send Password Reset Link
export const sendResetPasswordEmail = async (email, resetURL) => {
  try {
    // Note: If you don't have the user's name here, you can pass "User"
    const emailHtml = resetPasswordEmail("User", resetURL, COMPANY_NAME);

    const info = await transporter.sendMail({
      from: `"Security" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Reset Password",
      html: emailHtml,
    });

    console.log("Reset password email sent:", info.messageId);
    return true;
  } catch (error) {
    console.error("Email sending failed:", error);
    return false;
  }
};

// 4. Send Password Reset Success Confirmation
export const sendResetPasswordSuccessEmail = async (email) => {
  try {
    const loginUrl = `${BASE_URL}/login`;
    const emailHtml = passwordResetSuccessEmail("User", loginUrl, COMPANY_NAME);

    const info = await transporter.sendMail({
      from: `"Security" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Password Reset Successful",
      html: emailHtml,
    });

    console.log("Reset success email sent:", info.messageId);
    return true;
  } catch (error) {
    console.error("Email sending failed:", error);
    return false;
  }
};
