const ActivityLog =
  require("../models/ActivityLog");

exports.getActivities = async (req, res) => {
  const logs = await ActivityLog.find()
    .populate("user", "name")
    .sort({ createdAt: -1 });

  res.json(logs);
};