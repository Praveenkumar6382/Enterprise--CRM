const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const authorize = require("../middleware/authorize");
const userController = require("../controllers/userController");

// Admin only
router.use(auth);
router.use(authorize("Admin"));

router.get("/", userController.getUsers);
router.post("/", userController.createUser);
router.patch("/:id/status", userController.updateStatus);

module.exports = router;