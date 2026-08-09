import { useEffect, useState } from "react";
import axios from "axios";
import { FaBell, FaCheckCircle, FaClock } from "react-icons/fa";

import socket from "../socket/socket";

function Notifications() {
  const [notifications, setNotifications] = useState([]);

  const token = localStorage.getItem("token");

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // ========================================
  // FETCH NOTIFICATIONS
  // ========================================

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/notifications", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setNotifications(res.data.notifications || []);
    } catch (err) {
      console.error("Notification fetch error:", err);
    }
  };

  // ========================================
  // SOCKET.IO
  // ========================================

  useEffect(() => {
    if (!user?.id) return;

    // Join user's private room
    socket.emit("joinUser", user.id);

    // Listen for new notifications
    const handleNewNotification = (notification) => {
      console.log("🔔 New notification:", notification);

      setNotifications((prev) => [notification, ...prev]);
    };

    socket.on("newNotification", handleNewNotification);

    return () => {
      socket.off("newNotification", handleNewNotification);
    };
  }, [user?.id]);

  // ========================================
  // MARK AS READ
  // ========================================

  const markAsRead = async (id) => {
  try {
    const res = await axios.put(
      `http://localhost:5000/api/notifications/${id}/read`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const updatedNotification = res.data.notification;

    setNotifications((prev) =>
      prev.map((notification) =>
        notification._id === id
          ? {
              ...notification,
              isRead: true,
            }
          : notification
      )
    );

  } catch (err) {
    console.error(
      "Mark notification error:",
      err.response?.data || err.message
    );
  }
};
  // ========================================
  // UNREAD COUNT
  // ========================================

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead,
  ).length;

  // ========================================
  // UI
  // ========================================

  return (
    <div className="min-h-screen">
      {/* Header */}

      <div className="mb-6">
        <h2
          className="
            flex
            items-center
            gap-3
            text-2xl
            font-bold
            text-slate-800
            mb-1
          "
        >
          <FaBell className="text-blue-600" />
          Notifications
        </h2>

        <p className="text-slate-500">
          You have{" "}
          <span className="font-semibold text-blue-600">{unreadCount}</span>{" "}
          unread notifications
        </p>
      </div>

      {/* Empty State */}

      {notifications.length === 0 ? (
        <div
          className="
            bg-white
            p-10
            rounded-xl
            text-center
            shadow-sm
            border
            border-slate-200
            text-slate-600
          "
        >
          <FaBell
            className="
              mx-auto
              text-4xl
              text-slate-300
              mb-4
            "
          />

          <p>No notifications found.</p>
        </div>
      ) : (
        <div>
          {notifications.map((item) => (
            <div
              key={item._id}
              className={`
                  rounded-xl
                  p-5
                  mb-4
                  shadow-sm
                  border-l-4
                  ${
                    item.isRead
                      ? "bg-white border-slate-300"
                      : "bg-blue-50 border-blue-600"
                  }
                `}
            >
              <div
                className="
                    flex
                    justify-between
                    items-center
                    gap-4
                  "
              >
                {/* Notification Content */}

                <div>
                  <div className="flex items-center gap-2">
                    <h4
                      className="
                          text-lg
                          font-semibold
                          text-slate-900
                        "
                    >
                      {item.title || "Notification"}
                    </h4>

                    {!item.isRead && (
                      <span
                        className="
                            px-2
                            py-1
                            text-xs
                            font-semibold
                            bg-blue-600
                            text-white
                            rounded-full
                          "
                      >
                        NEW
                      </span>
                    )}
                  </div>

                  <p
                    className="
                        mt-1
                        text-slate-600
                      "
                  >
                    {item.message}
                  </p>

                  <div
                    className="
                        mt-3
                        flex
                        items-center
                        gap-2
                        text-sm
                        text-slate-500
                      "
                  >
                    <FaClock />

                    {new Date(item.createdAt).toLocaleString()}
                  </div>
                </div>

                {/* Mark Read */}

                {!item.isRead && (
                  <button
                    onClick={() => markAsRead(item._id)}
                    className="
                        flex
                        items-center
                        gap-2
                        bg-blue-600
                        hover:bg-blue-700
                        text-white
                        px-4
                        py-2
                        rounded-lg
                        transition
                        text-sm
                        font-medium
                        whitespace-nowrap
                      "
                  >
                    <FaCheckCircle />
                    Mark Read
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Notifications;
