import jwt from "jsonwebtoken";

export const generateTokenAndSetCookie = (res, userId) => {
  // Create JWT containing user identifier
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "7d", // Token validity period
  });

  // Attach JWT to response as a cookie
  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, // Cookie lifespan (7 days)
  });
};
