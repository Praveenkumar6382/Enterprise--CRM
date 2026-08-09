
import { useEffect, useState } from "react";
import axios from "axios";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  CartesianGrid,
  Legend,
} from "recharts";

import {
  FaUsers,
  FaHandshake,
  FaRupeeSign,
  FaChartLine,
} from "react-icons/fa";

import socket from "../socket/socket";

function Dashboard() {
  // ========================================
  // STATE
  // ========================================

  const [dashboard, setDashboard] = useState({
    totalLeads: 0,
    totalCustomers: 0,
    wonDeals: 0,
    revenue: 0,
    monthlyGrowth: 0,
  });

  const token = localStorage.getItem("token");

  // ========================================
  // FETCH DASHBOARD
  // ========================================

  const fetchDashboard = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("📊 Dashboard:", res.data);

      setDashboard(res.data);

    } catch (error) {
      console.error(
        "Dashboard fetch error:",
        error.response?.data || error.message
      );
    }
  };

  // ========================================
  // INITIAL LOAD + SOCKET.IO
  // ========================================

  useEffect(() => {
    fetchDashboard();

    // Dashboard changed
    const handleDashboardUpdate = () => {
      console.log("📊 Dashboard updated");

      fetchDashboard();
    };

    socket.on(
      "dashboardUpdated",
      handleDashboardUpdate
    );

    return () => {
      socket.off(
        "dashboardUpdated",
        handleDashboardUpdate
      );
    };
  }, []);

  // ========================================
  // DATA
  // ========================================

  const totalLeads = dashboard.totalLeads || 0;
const totalCustomers = dashboard.totalCustomers || 0;
const wonDeals = dashboard.wonDeals || 0;
const revenue = dashboard.revenue || 0;
const monthlyGrowth = dashboard.monthlyGrowth || 0;

// ========================================
// MONTH NAMES
// ========================================

const monthNames = [
"Jan",
"Feb",
"Mar",
"Apr",
"May",
"Jun",
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec",
];

// ========================================
// REAL LEAD CHART DATA
// ========================================

const leadData = (dashboard.monthlyLeads || []).map(
(item) => ({
month:
monthNames[item._id.month - 1],
leads: item.leads,
})
);

// ========================================
// REAL REVENUE CHART DATA
// ========================================

const revenueData = (
dashboard.monthlyRevenue || []
).map((item) => ({
month:
monthNames[item._id.month - 1],
revenue: item.revenue,
}));

// ========================================
// REAL DEAL STATUS DATA
// ========================================

const dealData = (
dashboard.leadsByStatus || []
).map((item) => ({
name: item._id,
value: item.count,
}));


  const COLORS = [
    "#198754",
    "#dc3545",
    "#0d6efd",
  ];

  // ========================================
  // UI
  // ========================================

  return (
    <div className="p-6">

      {/* TITLE */}

      <h1
        className="
          text-3xl
          font-bold
          text-slate-800
          mb-8
        "
      >
        CRM Dashboard Analytics
      </h1>


      {/* KPI CARDS */}

      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-4
          gap-5
          mb-8
        "
      >

        {/* Total Leads */}

        <div
          className="
            bg-blue-600
            text-white
            rounded-xl
            shadow-lg
            p-6
          "
        >
          <FaUsers
            size={36}
            className="mb-3"
          />

          <h6 className="text-lg">
            Total Leads
          </h6>

          <h2 className="text-3xl font-bold">
            {totalLeads}
          </h2>
        </div>


        {/* Won Deals */}

        <div
          className="
            bg-green-600
            text-white
            rounded-xl
            shadow-lg
            p-6
          "
        >
          <FaHandshake
            size={36}
            className="mb-3"
          />

          <h6 className="text-lg">
            Won Deals
          </h6>

          <h2 className="text-3xl font-bold">
            {wonDeals}
          </h2>
        </div>


        {/* Revenue */}

        <div
          className="
            bg-yellow-400
            text-slate-900
            rounded-xl
            shadow-lg
            p-6
          "
        >
          <FaRupeeSign
            size={36}
            className="mb-3"
          />

          <h6 className="text-lg">
            Revenue
          </h6>

          <h2 className="text-3xl font-bold">
            ₹{revenue.toLocaleString("en-IN")}
          </h2>
        </div>


        {/* Growth */}

        <div
          className="
            bg-cyan-500
            text-white
            rounded-xl
            shadow-lg
            p-6
          "
        >
          <FaChartLine
            size={36}
            className="mb-3"
          />

          <h6 className="text-lg">
            Monthly Growth
          </h6>

          <h2 className="text-3xl font-bold">
            {monthlyGrowth}%
          </h2>
        </div>

      </div>


      {/* CHARTS */}

      <div
        className="
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-6
          mb-6
        "
      >

        {/* BAR CHART */}

        <div
          className="
            bg-white
            rounded-xl
            shadow
            p-6
          "
        >
          <h4
            className="
              text-xl
              font-semibold
              mb-5
            "
          >
            Lead Growth
          </h4>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <BarChart data={leadData}>

              <CartesianGrid
                strokeDasharray="3 3"
              />

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Legend />

              <Bar
                dataKey="leads"
                fill="#0d6efd"
                radius={[
                  8,
                  8,
                  0,
                  0,
                ]}
              />

            </BarChart>
          </ResponsiveContainer>
        </div>


        {/* PIE CHART */}

        <div
          className="
            bg-white
            rounded-xl
            shadow
            p-6
          "
        >
          <h4
            className="
              text-xl
              font-semibold
              mb-5
            "
          >
            Deal Status
          </h4>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <PieChart>

              <Pie
                data={dealData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >

                {dealData.map(
                  (_, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index]}
                    />
                  )
                )}

              </Pie>

              <Tooltip />

              <Legend />

            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>


      {/* LINE CHART */}

      <div
        className="
          bg-white
          rounded-xl
          shadow
          p-6
        "
      >
        <h4
          className="
            text-xl
            font-semibold
            mb-5
          "
        >
          Revenue Trend
        </h4>

        <ResponsiveContainer
          width="100%"
          height={350}
        >
          <LineChart data={leadData}>

            <CartesianGrid
              strokeDasharray="3 3"
            />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Line
              type="monotone"
              dataKey="leads"
              stroke="#198754"
              strokeWidth={4}
            />

          </LineChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}

export default Dashboard;
