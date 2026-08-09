import { useEffect } from "react";
import socket from "../socket/socket";

function NotificationListener() {
  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  useEffect(() => {
    if (!user?.id) return;

    // Join user-specific room
    socket.emit("joinUser", user.id);

    // Join tenant room
    if (user?.tenantId) {
      socket.emit("joinTenant", user.tenantId);
    }

    const handleNotification = (notification) => {
      console.log(
        "🔔 New Notification:",
        notification
      );

      // Browser notification later
      alert(
        `${notification.title}\n${notification.message}`
      );
    };

    socket.on(
      "newNotification",
      handleNotification
    );

    return () => {
      socket.off(
        "newNotification",
        handleNotification
      );
    };
  }, []);

  return null;
}

export default NotificationListener;