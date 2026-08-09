const Lead = require("../models/Lead");

const logActivity = require("../utils/activityLogger");
const createNotification = require("../utils/createNotification");

// Add Lead
const addLead = async (req, res) => {
  try {
    const lead = await Lead.create({
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      value: req.body.value || 0,
      priority: req.body.priority || "Medium",
      status: req.body.status || "New",
      tenantId: req.user.tenantId,

      // RBAC ownership
      assignedTo: req.user.id,
    });
    

    await logActivity(
      req.user.id,
      "CREATE",
      "Lead",
      `Created lead ${lead.name}`
    );

    await createNotification(
      req.user.id,
      `Lead ${lead.name} created`,
      "lead"
    );

    const io = req.app.get("io");

if (io) {
  io.to(`tenant:${req.user.tenantId}`).emit("leadCreated", {
    message: `Lead ${lead.name} created`,
    lead,
  });
}

    res.status(201).json({
      success: true,
      message: "Lead Added Successfully",
      lead,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Leads
const getLeads = async (req, res) => {
  try {
    let leads;

    // Sales → only own leads
    if (req.user.role === "Sales") {
      leads = await Lead.find({
        tenantId: req.user.tenantId,
        assignedTo: req.user.id,
      }).populate("assignedTo", "name email");
    }
    // Admin & Manager → all tenant leads
    else {
      leads = await Lead.find({
        tenantId: req.user.tenantId,
      }).populate("assignedTo", "name email");
    }

    res.status(200).json({
      success: true,
      count: leads.length,
      leads,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Lead
const getLead = async (req, res) => {
  try {
    const lead = await Lead.findOne({
      _id: req.params.id,
      tenantId: req.user.tenantId,
    }).populate("assignedTo", "name email");

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead Not Found",
      });
    }

    res.status(200).json({
      success: true,
      lead,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Lead Status
const updateLeadStatus = async (req, res) => {
  try {
    const { status } = req.body;

    console.log("Lead ID:", req.params.id);
    console.log("New Status:", status);
    console.log("User:", req.user);

    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    lead.status = status;

    await lead.save();

    // Socket.IO notification
    if (req.io && req.user?.tenantId) {
      req.io
        .to(`tenant:${req.user.tenantId}`)
        .emit("leadUpdated", {
          message: `Lead ${lead.name} status updated`,
          lead,
        });
    }

    return res.status(200).json({
      success: true,
      message: "Lead status updated successfully",
      lead,
    });
  } catch (error) {
    console.error("UPDATE LEAD STATUS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Lead
const deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findOneAndDelete({
      _id: req.params.id,
      tenantId: req.user.tenantId,
    });

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead Not Found",
      });
    }

    await logActivity(
      req.user.id,
      "DELETE",
      "Lead",
      `Deleted lead ${lead.name}`
    );

    await createNotification(
      req.user.id,
      `Lead ${lead.name} deleted`,
      "lead"
    );

    io.to(`tenant:${req.user.tenantId}`).emit("leadDeleted", {
  message: `Lead ${lead.name} deleted`,
  leadId: lead._id,
});

    res.status(200).json({
      success: true,
      message: "Lead Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addLead,
  getLeads,
  getLead,
  updateLeadStatus,
  deleteLead,
};