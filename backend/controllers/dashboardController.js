const Lead = require("../models/Lead");
const Customer = require("../models/Customer");
const redis = require("../config/redis");

const getDashboard = async (req, res) => {
try {
const tenantId = req.user.tenantId;


// ========================================
// TENANT-SPECIFIC REDIS CACHE
// ========================================

const cacheKey = `dashboard:${tenantId}`;

const cachedData = await redis.get(cacheKey);

if (cachedData) {
  console.log("📦 Dashboard data from Redis");

  return res.json(JSON.parse(cachedData));
}

console.log("🗄️ Dashboard data from MongoDB");

// ========================================
// BASIC COUNTS
// ========================================

const totalLeads = await Lead.countDocuments({
  tenantId,
});

const totalCustomers = await Customer.countDocuments({
  tenantId,
});

// ========================================
// WON DEALS
// ========================================

const wonLeads = await Lead.find({
  tenantId,
  status: "Won",
}).select("value");

const wonDeals = wonLeads.length;

// ========================================
// REVENUE
// Sum of Won lead values
// ========================================

const revenue = wonLeads.reduce(
  (total, lead) => total + (lead.value || 0),
  0
);

// ========================================
// LEAD STATUS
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
// CUSTOMER STAGE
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
// MONTHLY LEADS
// Last 6 Months
// ========================================

const sixMonthsAgo = new Date();

sixMonthsAgo.setMonth(
  sixMonthsAgo.getMonth() - 5
);

sixMonthsAgo.setDate(1);
sixMonthsAgo.setHours(0, 0, 0, 0);

const monthlyLeads = await Lead.aggregate([
  {
    $match: {
      tenantId,
      createdAt: {
        $gte: sixMonthsAgo,
      },
    },
  },
  {
    $group: {
      _id: {
        year: {
          $year: "$createdAt",
        },
        month: {
          $month: "$createdAt",
        },
      },
      leads: {
        $sum: 1,
      },
    },
  },
  {
    $sort: {
      "_id.year": 1,
      "_id.month": 1,
    },
  },
]);

// ========================================
// MONTHLY REVENUE
// Last 6 Months - Won Deals
// ========================================

const monthlyRevenue = await Lead.aggregate([
  {
    $match: {
      tenantId,
      status: "Won",
      createdAt: {
        $gte: sixMonthsAgo,
      },
    },
  },
  {
    $group: {
      _id: {
        year: {
          $year: "$createdAt",
        },
        month: {
          $month: "$createdAt",
        },
      },
      revenue: {
        $sum: "$value",
      },
    },
  },
  {
    $sort: {
      "_id.year": 1,
      "_id.month": 1,
    },
  },
]);

// ========================================
// MONTHLY GROWTH
// ========================================

const now = new Date();

const currentMonthStart = new Date(
  now.getFullYear(),
  now.getMonth(),
  1
);

const previousMonthStart = new Date(
  now.getFullYear(),
  now.getMonth() - 1,
  1
);

const currentMonthLeads =
  await Lead.countDocuments({
    tenantId,
    createdAt: {
      $gte: currentMonthStart,
    },
  });

const previousMonthLeads =
  await Lead.countDocuments({
    tenantId,
    createdAt: {
      $gte: previousMonthStart,
      $lt: currentMonthStart,
    },
  });

let monthlyGrowth = 0;

if (previousMonthLeads > 0) {
  monthlyGrowth = Math.round(
    ((currentMonthLeads -
      previousMonthLeads) /
      previousMonthLeads) *
      100
  );
} else if (currentMonthLeads > 0) {
  monthlyGrowth = 100;
}

// ========================================
// FINAL DASHBOARD DATA
// ========================================

const dashboardData = {
  totalLeads,
  totalCustomers,
  wonDeals,
  revenue,
  monthlyGrowth,
  leadsByStatus,
  customersByStage,
  monthlyLeads,
  monthlyRevenue,
};

// ========================================
// REDIS CACHE
// ========================================

await redis.set(
  cacheKey,
  JSON.stringify(dashboardData),
  "EX",
  60
);

// ========================================
// SOCKET.IO
// ========================================

const io = req.app.get("io");

if (io) {
  io.to(`tenant:${tenantId}`).emit(
    "dashboardUpdated",
    dashboardData
  );
}

res.json(dashboardData);


} catch (error) {
console.error(
"Dashboard error:",
error
);


res.status(500).json({
  success: false,
  message: error.message,
});

}
};

module.exports = {
getDashboard,
};
