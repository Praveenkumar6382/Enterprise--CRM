const Notification = require("../models/Notification");

const createNotification = async (
  userId,
  message,
  type = "system"
) => {
  try {
    await Notification.create({
      user: userId,
      message,
      type,
    });
  } catch (err) {
    console.log(err);
  }
};

module.exports = createNotification;