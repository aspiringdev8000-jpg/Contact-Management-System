const asynchandler = require("express-async-handler");
const jwt = require("jsonwebtoken");

// Middleware to validate JWT token
const validateToken = asynchandler(async (req, res, next) => {
  let token;
  let authHeader = req.headers.authorization || req.headers.Authorization;

    if (authHeader && authHeader.startsWith("Bearer")) {
      token = authHeader.split(" ")[1];

  //     jwt.verify(
  //   token,
  //   process.env.ACCESS_TOKEN_SECRET,
  //   (err, decoded) => {
  //     if (err) {
  //       res.status(401);
  //       throw new Error("User Not authorized");
  //     }

  //     req.user = decoded.user;
  //     next();
  //   }
  // );
    }

    if (!token) {
      return res.status(401).json({ message: "Unauthorized: No token provided" });
    }

    try {
      const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
      req.user = decoded;
      next();
    } catch (error) {
      console.error("Token verification failed:", error);
      return res.status(401).json({ message: "Unauthorized: Invalid token" });
    }
});

module.exports = validateToken;