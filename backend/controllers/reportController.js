const Lead = require("../models/Lead");
const Customer = require("../models/Customer");

exports.getReports = async (req, res) => {
try {
const tenantId = req.user?.tenantId;


if (!tenantId) {
  return res.status(401).json({
    success: false,
    message: "Unauthorized",
  });
}

// ========================================
// LEADS BY STATUS
// ========================================

const leadsByStatus = await Lead.aggregate([
  {
    $match: {
      tenantId,
    },
  },
  {
    $group: {
      _id: "$status",
      count: {
        $sum: 1,
      },
    },
  },
  {
    $sort: {
      count: -1,
    },
  },
]);

// ========================================
// CUSTOMERS BY STAGE
// ========================================

const customersByStage = await Customer.aggregate([
  {
    $match: {
      tenantId,
    },
  },
  {
    $group: {
      _id: "$stage",
      count: {
        $sum: 1,
      },
    },
  },
  {
    $sort: {
      count: -1,
    },
  },
]);

// ========================================
// TOTAL LEADS
// ========================================

const totalLeads = await Lead.countDocuments({
  tenantId,
});

// ========================================
// TOTAL CUSTOMERS
// ========================================

const totalCustomers =
  await Customer.countDocuments({
    tenantId,
  });

// ========================================
// WON DEALS
// Use Lead.status = Won
// ========================================

const wonLeads = await Lead.find({
  tenantId,
  status: "Won",
}).select("value");

const wonDeals = wonLeads.length;

// ========================================
// REVENUE
// ========================================

const revenue = wonLeads.reduce(
  (total, lead) =>
    total + (Number(lead.value) || 0),
  0
);

// ========================================
// CONVERSION RATE
// ========================================

const conversionRate =
  totalLeads > 0
    ? Number(
        (
          (wonDeals / totalLeads) *
          100
        ).toFixed(1)
      )
    : 0;

// ========================================
// RESPONSE
// ========================================

res.json({
  success: true,

  summary: {
    totalLeads,
    totalCustomers,
    wonDeals,
    revenue,
    conversionRate,
  },

  breakdown: {
    leadsByStatus,
    customersByStage,
  },
});


} catch (error) {
console.error(
"Reports error:",
error
);


res.status(500).json({
  success: false,
  message: error.message,
});


}
};
