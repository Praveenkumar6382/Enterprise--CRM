import { useEffect, useState } from "react";
import axios from "axios";

import {
BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
PieChart,
Pie,
Cell,
ResponsiveContainer,
CartesianGrid,
Legend,
} from "recharts";

function Reports() {
const [data, setData] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

// ========================================
// FETCH REPORTS
// ========================================

useEffect(() => {
const fetchReports = async () => {
try {
setLoading(true);
setError("");


    const token = localStorage.getItem("token");

    const res = await axios.get(
      "http://localhost:5000/api/reports",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log("📊 Reports:", res.data);

    setData(res.data);
  } catch (err) {
    console.error(
      "Reports error:",
      err.response?.data || err.message
    );

    setError(
      err.response?.data?.message ||
        "Failed to load reports"
    );
  } finally {
    setLoading(false);
  }
};

fetchReports();


}, []);

// ========================================
// LOADING
// ========================================

if (loading) {
return ( <div
     className="
       min-h-screen
       flex
       items-center
       justify-center
       text-lg
       font-semibold
       text-slate-600
     "
   >
Loading reports... </div>
);
}

// ========================================
// ERROR
// ========================================

if (error) {
return ( <div
     className="
       min-h-screen
       flex
       items-center
       justify-center
       text-red-600
       font-semibold
     "
   >
{error} </div>
);
}

if (!data) {
return null;
}

// ========================================
// COLORS
// ========================================

const COLORS = [
"#8884d8",
"#82ca9d",
"#ffc658",
"#ff6b6b",
"#00bcd4",
"#ff9800",
"#9c27b0",
];

// ========================================
// SAFE DATA
// ========================================

const summary = data.summary || {};

const leadsByStatus =
data.breakdown?.leadsByStatus || [];

const customersByStage =
data.breakdown?.customersByStage || [];

// ========================================
// UI
// ========================================

return ( <div
   className="
     min-h-screen
     bg-slate-100
     p-4
     sm:p-6
     lg:p-8
   "
 >
{/* ========================================
HEADING
======================================== */}


  <h2
    className="
      text-xl
      sm:text-2xl
      font-bold
      text-black
      mb-6
    "
  >
    📊 Reports Dashboard
  </h2>

  {/* ========================================
      SUMMARY CARDS
  ======================================== */}

  <div
    className="
      grid
      grid-cols-1
      sm:grid-cols-2
      lg:grid-cols-5
      gap-5
    "
  >
    {/* TOTAL LEADS */}

    <div
      className="
        bg-white
        rounded-xl
        shadow-md
        p-5
        text-center
      "
    >
      <h3 className="text-slate-600 font-medium">
        Total Leads
      </h3>

      <h1
        className="
          text-3xl
          font-bold
          text-slate-900
          mt-2
        "
      >
        {summary.totalLeads || 0}
      </h1>
    </div>

    {/* TOTAL CUSTOMERS */}

    <div
      className="
        bg-white
        rounded-xl
        shadow-md
        p-5
        text-center
      "
    >
      <h3 className="text-slate-600 font-medium">
        Total Customers
      </h3>

      <h1
        className="
          text-3xl
          font-bold
          text-slate-900
          mt-2
        "
      >
        {summary.totalCustomers || 0}
      </h1>
    </div>

    {/* WON DEALS */}

    <div
      className="
        bg-white
        rounded-xl
        shadow-md
        p-5
        text-center
      "
    >
      <h3 className="text-slate-600 font-medium">
        Won Deals
      </h3>

      <h1
        className="
          text-3xl
          font-bold
          text-green-600
          mt-2
        "
      >
        {summary.wonDeals || 0}
      </h1>
    </div>

    {/* REVENUE */}

    <div
      className="
        bg-white
        rounded-xl
        shadow-md
        p-5
        text-center
      "
    >
      <h3 className="text-slate-600 font-medium">
        Revenue
      </h3>

      <h1
        className="
          text-3xl
          font-bold
          text-blue-600
          mt-2
        "
      >
        ₹
        {Number(
          summary.revenue || 0
        ).toLocaleString("en-IN")}
      </h1>
    </div>

    {/* CONVERSION RATE */}

    <div
      className="
        bg-white
        rounded-xl
        shadow-md
        p-5
        text-center
      "
    >
      <h3 className="text-slate-600 font-medium">
        Conversion Rate
      </h3>

      <h1
        className="
          text-3xl
          font-bold
          text-purple-600
          mt-2
        "
      >
        {summary.conversionRate || 0}%
      </h1>
    </div>
  </div>

  {/* ========================================
      LEADS BY STATUS
  ======================================== */}

  <div
    className="
      mt-10
      bg-white
      rounded-xl
      shadow-md
      p-4
      sm:p-6
    "
  >
    <h3
      className="
        text-lg
        sm:text-xl
        font-semibold
        text-slate-800
        mb-5
      "
    >
      Leads by Status
    </h3>

    <div className="w-full h-[300px]">
      <ResponsiveContainer
        width="100%"
        height="100%"
      >
        <BarChart data={leadsByStatus}>
          <CartesianGrid
            strokeDasharray="3 3"
          />

          <XAxis dataKey="_id" />

          <YAxis />

          <Tooltip />

          <Legend />

          <Bar
            dataKey="count"
            fill="#8884d8"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>

  {/* ========================================
      CUSTOMERS BY STAGE
  ======================================== */}

  <div
    className="
      mt-10
      bg-white
      rounded-xl
      shadow-md
      p-4
      sm:p-6
    "
  >
    <h3
      className="
        text-lg
        sm:text-xl
        font-semibold
        text-slate-800
        mb-5
      "
    >
      Customers by Stage
    </h3>

    <div className="w-full h-[300px]">
      <ResponsiveContainer
        width="100%"
        height="100%"
      >
        <PieChart>
          <Pie
            data={customersByStage}
            dataKey="count"
            nameKey="_id"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label
          >
            {customersByStage.map(
              (entry, index) => (
                <Cell
                  key={index}
                  fill={
                    COLORS[
                      index % COLORS.length
                    ]
                  }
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
</div>


);
}

export default Reports;
