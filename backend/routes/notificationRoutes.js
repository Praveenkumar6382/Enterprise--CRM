const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  createNotification,
  getNotifications,
  markAsRead,
} = require("../controllers/notificationController");

router.post("/",auth,createNotification);




// ========================================
// GET USER NOTIFICATIONS
// ========================================

router.get("/", auth, getNotifications);

// ========================================
// MARK NOTIFICATION AS READ
// ========================================

router.put("/:id/read", auth, markAsRead);

module.exports = router;
