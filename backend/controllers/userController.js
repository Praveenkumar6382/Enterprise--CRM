const User = require("../models/User");
const bcrypt = require("bcryptjs");

// GET USERS (Admin only)
exports.getUsers = async (req, res) => {
  const users = await User.find({
    tenantId: req.user.tenantId,
  }).select("-password");

  res.json(users);
};

// CREATE USER
exports.createUser = async (req, res) => {
  const { name, email, role } = req.body;

  const hashedPassword = await bcrypt.hash("123456", 10);

  const user = await User.create({
    tenantId: req.user.tenantId,
    name,
    email,
    role,
    password: hashedPassword,
  });

  res.status(201).json(user);
};

// ENABLE / DISABLE USER
exports.updateStatus = async (req, res) => {
  const { isActive } = req.body;

  await User.findOneAndUpdate(
    {
      _id: req.params.id,
      tenantId: req.user.tenantId,
    },
    { isActive }
  );

  res.json({ success: true });
};