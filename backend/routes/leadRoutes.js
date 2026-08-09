const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const {
  addLead,
  getLeads,
  getLead,
  updateLeadStatus,
  deleteLead,
} = require("../controllers/leadController");

// Create Lead
router.post("/", auth, authorize("Admin", "Manager", "Sales"), addLead);

// Get All Leads
router.get("/", auth, authorize("Admin", "Manager", "Sales"), getLeads);

// Get Single Lead
router.get("/:id", auth, authorize("Admin", "Manager", "Sales"), getLead);

// Update Lead
router.put("/:id/status", auth, authorize("Admin", "Manager", "Sales"), updateLeadStatus);

// Delete Lead
router.delete("/:id", auth, authorize("Admin", "Manager"), deleteLead);

module.exports = router;
