const express = require("express");
const router = express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const authorize =
require("../middleware/authorize");


//admin only route

router.get(
  "/admin",
  authMiddleware,
  authorize("admin"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome Admin",
    });
  }
);

//admin+manager route
router.get(
  "/reports",
  authMiddleware,
  authorize(
    "admin",
    "manager"
  ),
  (req, res) => {
    res.json({
      success: true,
      message: "Reports Access",
    });
  }
);

//all role routes

router.get(
  "/dashboard",
  authMiddleware,
  authorize(
    "Admin",
    "Manager",
    "Sales"
  ),
  (req, res) => {
    res.json({
      success: true,
      message: "Dashboard Access",
    });
  }
); 
module.exports = router;