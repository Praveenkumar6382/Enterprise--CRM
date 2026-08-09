import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaUserPlus,
  FaBell,
  FaUserCircle,
  FaSearch,
  FaSignOutAlt,
} from "react-icons/fa";

import { useNotifications } from "../context/NotificationContext";

function Navbar() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const { unreadCount } = useNotifications();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // =========================
  // LOGOUT
  // =========================

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    navigate("/");
  };

  // =========================
  // SEARCH
  // =========================

  const handleSearch = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    console.log("Searching:", search);

    // Later you can connect this
    // to your Leads / Customers search API.
  };

  return (
    <header
      className="
        h-[70px]
        bg-white
        border-b
        border-slate-200
        sticky
        top-0
        z-40
        px-6
        flex
        items-center
        justify-between
      "
    >
      {/* =========================
          LEFT - SEARCH
      ========================= */}

      <form
        onSubmit={handleSearch}
        className="
          relative
          w-[320px]
        "
      >
        <FaSearch
          className="
            absolute
            left-3
            top-1/2
            -translate-y-1/2
            text-slate-400
          "
          size={15}
        />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search leads, customers..."
          className="
            w-full
            h-10
            pl-10
            pr-4
            bg-slate-50
            border
            border-slate-200
            rounded-lg
            text-sm
            text-slate-700
            placeholder:text-slate-400
            focus:outline-none
            focus:ring-2
            focus:ring-blue-500
            focus:border-transparent
          "
        />
      </form>

      {/* =========================
          RIGHT SECTION
      ========================= */}

      <div className="flex items-center gap-4">
        {/* =========================
            ADD CUSTOMER
        ========================= */}

        <button
          onClick={() => navigate("/customers/add")}
          className="
            flex
            items-center
            gap-2
            px-4
            py-2
            bg-blue-600
            text-white
            rounded-lg
            text-sm
            font-medium
            hover:bg-blue-700
            transition
            shadow-sm
          "
        >
          <FaUserPlus size={14} />

          <span>Add Customer</span>
        </button>

        {/* =========================
NOTIFICATIONS
========================= */}

        <button
          onClick={() => navigate("/notifications")}
          className=" relative w-10 h-10 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-blue-600 transition "
          title="Notifications"
        >
          {" "}
          <FaBell className="text-lg" />{" "}
          {unreadCount > 0 && (
            <span className=" absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full bg-red-500 text-white text-[10px] font-bold border-2 border-white ">
              {" "}
              {unreadCount > 99 ? "99+" : unreadCount}{" "}
            </span>
          )}{" "}
        </button>

        {/* Divider */}

        <div className="h-8 w-px bg-slate-200" />

        {/* =========================
            PROFILE
        ========================= */}

        <button
          onClick={() => navigate("/profile")}
          className="
            flex
            items-center
            gap-2
            px-2
            py-1.5
            rounded-lg
            hover:bg-slate-50
            transition
            text-left
          "
        >
          <FaUserCircle size={32} className="text-slate-400" />

          <div>
            <p
              className="
                text-sm
                font-semibold
                text-slate-700
              "
            >
              {user?.name || "Admin"}
            </p>

            <p
              className="
                text-xs
                text-slate-400
              "
            >
              {user?.role || "Manager"}
            </p>
          </div>
        </button>

        {/* =========================
            LOGOUT
        ========================= */}

        <button
          onClick={handleLogout}
          className="
            w-10
            h-10
            flex
            items-center
            justify-center
            rounded-lg
            text-slate-400
            hover:text-red-500
            hover:bg-red-50
            transition
          "
          title="Logout"
        >
          <FaSignOutAlt size={17} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;
