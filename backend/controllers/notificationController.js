const Notification = require("../models/Notification");

// ========================================
// CREATE NOTIFICATION
// ========================================

exports.createNotification = async (req, res) => {
try {
const {
userId,
title,
message,
type,
} = req.body;

// Validate required fields
if (!userId || !title || !message) {
  return res.status(400).json({
    success: false,
    message: "userId, title and message are required",
  });
}

// Create notification
const notification = await Notification.create({
  user: userId,
  title,
  message,
  type: type || "Task",
  isRead: false,
});

// Get Socket.IO
const io = req.app.get("io");

// Send real-time notification
if (io) {
  io.to(`user:${userId}`).emit(
    "newNotification",
    notification
  );

  console.log(
    `🔔 Notification sent to user:${userId}`
  );
}

return res.status(201).json({
  success: true,
  message: "Notification created successfully",
  notification,
});


} catch (error) {
console.error(
"❌ Create notification error:",
error
);


return res.status(500).json({
  success: false,
  message: error.message,
});


}
};


// ========================================
// GET USER NOTIFICATIONS
// ========================================

exports.getNotifications = async (req, res) => {
try {
const notifications = await Notification.find({
user: req.user.id,
}).sort({ createdAt: -1 });


res.status(200).json({
  success: true,
  count: notifications.length,
  notifications,
});


} catch (error) {
console.error(
"Get notifications error:",
error
);


res.status(500).json({
  success: false,
  message: error.message,
});


}
};

// ========================================
// MARK NOTIFICATION AS READ
// ========================================

exports.markAsRead = async (req, res) => {
try {
const notification =
await Notification.findOneAndUpdate(
{
_id: req.params.id,
user: req.user.id,
},
{
$set: {
isRead: true,
},
},
{
new: true,
}
);


if (!notification) {
  return res.status(404).json({
    success: false,
    message: "Notification not found",
  });
}

// Socket.IO
const io = req.app.get("io");

if (io) {
  io.to(`user:${notification.userId}`).emit(
    "notificationRead",
    notification
  );
}

res.status(200).json({
  success: true,
  message: "Notification marked as read",
  notification,
});


} catch (error) {
console.error(
"Mark as read error:",
error
);


res.status(500).json({
  success: false,
  message: error.message,
});


}
};
