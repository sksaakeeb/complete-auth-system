import jwt from "jsonwebtoken";

/**
 * Middleware to verify JWT from HTTP-only cookies
 * Attaches authenticated user ID to request object
 */
export const verifyToken = (req, res, next) => {
  // Extract JWT from cookies
  const token = req.cookies.token;

  // Reject request if token is missing
  if (!token) {
    return res
      .status(400)
      .json({ message: "Unauthorized - No token provided" });
  }
  try {
    // Verify and decode JWT
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    if (!decodedToken) {
      return res.status(400).json({ message: "Unauthorized - Invalid token" });
    }

    // Attach user ID to request for downstream handlers
    req.userId = decodedToken.userId;
    next();
  } catch (error) {
    // Token expired or invalid
    return res.status(400).json({ message: "Internal server error" });
  }
};
