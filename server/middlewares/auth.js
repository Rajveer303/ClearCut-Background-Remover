import jwt from "jsonwebtoken";

// Middleware to decode Clerk JWT token and attach user to req
const authUser = async (req, res, next) => {
  try {
    // Token aayega => Authorization: Bearer <token>
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not Authorized, Please Login Again",
      });
    }

    // Verify and decode token
    const decoded = jwt.verify(token, process.env.CLERK_JWT_SECRET);

    // Attach user info
    req.user = {
      id: decoded.clerkId,
      email: decoded.email,
    };

    next();
  } catch (error) {
    console.log("Auth error :>> ", error.message);
    res.status(401).json({ success: false, message: "Invalid or Expired Token" });
  }
};

export default authUser;
