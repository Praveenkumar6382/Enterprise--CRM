const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized - Token missing",
    });
  }

  try {
    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ IMPORTANT: Attach ALL required fields
    req.user = {
      _id: decoded.id,        // Mongo ObjectId
      id: decoded.id,         // Optional (safe)
      role: decoded.role,     // "Admin" | "Manager" | "Sales"
      tenantId: decoded.tenantId,
      email: decoded.email,   // optional
      name: decoded.name      // optional
    };

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized - Invalid token",
    });
  }
};