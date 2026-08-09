
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import axios from "axios";
import socket from "../socket/socket";

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [unreadCount, setUnreadCount] = useState(0);
  const [authVersion, setAuthVersion] = useState(0);

  // ========================================
  // GET USER
  // ========================================

  const getUser = () => {
    try {
      return JSON.parse(
        localStorage.getItem("user") || "{}"
      );
    } catch (error) {
      console.error("User parsing error:", error);
      return {};
    }
  };

  // ========================================
  // FETCH UNREAD COUNT
  // ========================================

  const fetchUnreadCount = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        console.log("❌ No token");
        setUnreadCount(0);
        return;
      }

      console.log("📡 Fetching notifications...");

      const res = await axios.get(
        "http://localhost:5000/api/notifications",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(
        "📩 Notification response:",
        res.data
      );

      const notifications =
        res.data.notifications || [];

      const unread = notifications.filter(
        (notification) =>
          notification.isRead === false
      );

      console.log(
        "🔴 UNREAD COUNT:",
        unread.length
      );

      setUnreadCount(unread.length);

    } catch (error) {
      console.error(
        "❌ Notification API error:",
        error.response?.data || error.message
      );
    }
  };

  // ========================================
  // LISTEN FOR LOGIN / LOGOUT
  // ========================================

  useEffect(() => {
    const handleAuthChanged = () => {
      console.log(
        "🔥 AUTH CHANGED EVENT RECEIVED"
      );

      setAuthVersion((prev) => prev + 1);
    };

    window.addEventListener(
      "authChanged",
      handleAuthChanged
    );

    return () => {
      window.removeEventListener(
        "authChanged",
        handleAuthChanged
      );
    };
  }, []);

  // ========================================
  // INITIALIZE NOTIFICATIONS
  // RUNS AFTER LOGIN TOO
  // ========================================

  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = getUser();

    const userId =
      user?.id || user?._id;

    console.log(
      "🔄 Notification initialization"
    );

    console.log(
      "Token exists:",
      !!token
    );

    console.log(
      "User ID:",
      userId
    );

    // ========================================
    // NOT LOGGED IN
    // ========================================

    if (!token || !userId) {
      setUnreadCount(0);
      return;
    }

    // ========================================
    // FETCH CURRENT COUNT
    // ========================================

    fetchUnreadCount();

    // ========================================
    // SOCKET CONNECTION
    // ========================================

    if (!socket.connected) {
      socket.connect();
    }

    // ========================================
    // JOIN USER ROOM
    // ========================================

    const joinUserRoom = () => {
      console.log(
        "👤 Joining user notification room:",
        userId
      );

      socket.emit(
        "joinUser",
        userId
      );
    };

    if (socket.connected) {
      joinUserRoom();
    }

    socket.on(
      "connect",
      joinUserRoom
    );

    // ========================================
    // NEW NOTIFICATION
    // ========================================

    const handleNewNotification = (
      notification
    ) => {
      console.log(
        "🔔 NEW NOTIFICATION:",
        notification
      );

      if (!notification.isRead) {
        setUnreadCount(
          (prev) => prev + 1
        );
      }
    };

    // ========================================
    // NOTIFICATION READ
    // ========================================

    const handleNotificationRead = (
      notification
    ) => {
      console.log(
        "✅ NOTIFICATION READ:",
        notification
      );

      if (notification.isRead) {
        setUnreadCount(
          (prev) =>
            prev > 0
              ? prev - 1
              : 0
        );
      }
    };

    socket.on(
      "newNotification",
      handleNewNotification
    );

    socket.on(
      "notificationRead",
      handleNotificationRead
    );

    // ========================================
    // CLEANUP
    // ========================================

    return () => {
      socket.off(
        "connect",
        joinUserRoom
      );

      socket.off(
        "newNotification",
        handleNewNotification
      );

      socket.off(
        "notificationRead",
        handleNotificationRead
      );
    };

  }, [authVersion]);

  // ========================================
  // CONTEXT
  // ========================================

  return (
    <NotificationContext.Provider
      value={{
        unreadCount,
        fetchUnreadCount,
        setUnreadCount,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

// ========================================
// CUSTOM HOOK
// ========================================

export const useNotifications = () => {
  return useContext(
    NotificationContext
  );
};

