import { NavLink, useNavigate } from "react-router-dom";

import {
  FaHome,
  FaUsers,
  FaColumns,
  FaHistory,
  FaCreditCard,
  FaChartBar,
  FaSignOutAlt,
  FaTasks,
  FaRobot,
} from "react-icons/fa";

function Sidebar() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  const role = user?.role;

  // =========================
  // LOGOUT
  // =========================

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    navigate("/");
  };

  // =========================
  // LINK STYLE
  // =========================

  const linkStyle = ({ isActive }) =>
    `
      flex
      items-center
      gap-3
      px-4
      py-2.5
      rounded-lg
      text-sm
      font-medium
      mb-1.5
      transition-all
      duration-200
      ${
        isActive
          ? "bg-blue-600 text-white shadow-sm"
          : "text-slate-300 hover:bg-slate-800 hover:text-white"
      }
    `;

  return (
    <aside
      className="
        fixed
        top-0
        left-0
        z-50
        w-[250px]
        h-screen
        bg-slate-950
        flex
        flex-col
      "
    >

      {/* =========================
          BRAND
      ========================= */}

      <div className="px-5 py-5 border-b border-slate-800">

        <h2 className="text-white text-xl font-bold">
          CRM PRO
        </h2>

        <p className="text-slate-500 text-xs mt-1">
          Enterprise CRM
        </p>

      </div>


      {/* =========================
          MENU
      ========================= */}

      <nav
        className="
          flex-1
          overflow-y-auto
          px-4
          py-4
        "
      >

        {/* Dashboard */}

        <NavLink
          to="/dashboard"
          className={linkStyle}
        >
          <FaHome size={16} />
          <span>Dashboard</span>
        </NavLink>


        {/* Leads */}

        <NavLink
          to="/leads"
          className={linkStyle}
        >
          <FaUsers size={16} />
          <span>Leads</span>
        </NavLink>


        {/* Customers */}

        <NavLink
          to="/customers"
          className={linkStyle}
        >
          <FaUsers size={16} />
          <span>Customers</span>
        </NavLink>


        {/* Tasks */}

        <NavLink
          to="/task"
          className={linkStyle}
        >
          <FaTasks size={16} />
          <span>Tasks</span>
        </NavLink>


        {/* AI Assistant */}

        <NavLink
          to="/ai-assistant"
          className={linkStyle}
        >
          <FaRobot size={16} />
          <span>AI Assistant</span>
        </NavLink>


        {/* Pipeline */}

        <NavLink
          to="/pipeline"
          className={linkStyle}
        >
          <FaColumns size={16} />
          <span>Pipeline</span>
        </NavLink>


        {/* Activities */}

        <NavLink
          to="/activities"
          className={linkStyle}
        >
          <FaHistory size={16} />
          <span>Activity Logs</span>
        </NavLink>


        {/* Reports */}

        {(role === "Admin" || role === "Manager") && (
          <NavLink
            to="/reports"
            className={linkStyle}
          >
            <FaChartBar size={16} />
            <span>Reports</span>
          </NavLink>
        )}


        {/* User Management */}

        {role === "Admin" && (
          <NavLink
            to="/users"
            className={linkStyle}
          >
            <FaUsers size={16} />
            <span>User Management</span>
          </NavLink>
        )}


        {/* Billing */}

        <NavLink
          to="/billing"
          className={linkStyle}
        >
          <FaCreditCard size={16} />
          <span>Billing</span>
        </NavLink>

      </nav>


      {/* =========================
          USER SECTION
      ========================= */}

      <div
        className="
          border-t
          border-slate-800
          p-4
        "
      >

        <div className="flex items-center justify-between">

          {/* User */}

          <div className="min-w-0">

            <p
              className="
                text-sm
                font-semibold
                text-white
                truncate
              "
            >
              {user?.name || "User"}
            </p>

            <p className="text-xs text-slate-500 mt-0.5">
              {role || "Sales"}
            </p>

          </div>


          {/* Logout */}

          <button
            onClick={handleLogout}
            className="
              w-9
              h-9
              flex
              items-center
              justify-center
              rounded-lg
              text-slate-400
              hover:text-red-400
              hover:bg-slate-800
              transition
            "
            title="Logout"
          >
            <FaSignOutAlt size={17} />
          </button>

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;