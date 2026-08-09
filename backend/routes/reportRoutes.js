const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");
const { getReports } = require("../controllers/reportController");

router.get(
  "/",
  auth,
  authorize("Admin", " Manager"), getReports);

module.exports = router;