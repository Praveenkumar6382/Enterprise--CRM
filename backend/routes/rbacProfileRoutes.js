const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

router.get("/profile", authMiddleware, async (req, res) => {
  res.json({
    success: true,
    user: req.user,
    tenantId: req.user.tenantId,
  });
});

module.exports = router;