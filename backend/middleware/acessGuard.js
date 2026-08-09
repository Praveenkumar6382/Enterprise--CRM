// middleware/accessGuard.js

module.exports = ({ roles = [], requireSubscription = false }) => {
  return (req, res, next) => {
    // 1️⃣ Auth check
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // 2️⃣ Role check
    if (roles.length && !roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied (role)" });
    }

    // 3️⃣ Subscription check
    if (
      requireSubscription &&
      req.user.subscription?.status !== "active"
    ) {
      return res
        .status(403)
        .json({ message: "Upgrade your plan to continue" });
    }

    next();
  };
};