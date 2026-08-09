const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const {
  chat,
  leadSummary,
  followUpEmail,
  whatsappMessage,
} = require("../controllers/aiController");

// General AI Chat
router.post("/chat", auth, authorize("Admin", "Manager", "Sales"), chat);

// AI Lead Summary
router.post(
  "/lead-summary/:leadId",
  auth,
  authorize("Admin", "Manager", "Sales"),
  leadSummary,
);

// AI Follow-up Email
router.post(
  "/follow-up-email/:leadId",
  auth,
  authorize("Admin", "Manager", "Sales"),
  followUpEmail,
);

router.post(
  "/whatsapp/:leadId",
  auth,
  authorize("Admin", "Manager", "Sales"),
  whatsappMessage,
);

module.exports = router;
