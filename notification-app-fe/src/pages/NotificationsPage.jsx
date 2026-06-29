import { useState } from "react";
import useNotifications from "../hooks/useNotifications";
import NotificationCard from "../components/NotificationCard";
import NotificationFilter from "../components/NotificationFilter";
import Pagination from "../components/Pagination";

function NotificationsPage() {
  const [page, setPage] = useState(1);
  const [type, setType] = useState("");

  const {
    notifications,
    loading,
    error,
    totalPages,
  } = useNotifications(page, 10, type);

  const [readNotifications, setReadNotifications] = useState(
    JSON.parse(localStorage.getItem("readNotifications")) || []
  );

  const markAsRead = (id) => {
    const updated = [...readNotifications, id];
    setReadNotifications(updated);

    localStorage.setItem(
      "readNotifications",
      JSON.stringify(updated)
    );
  };

  if (loading) return <h2>Loading...</h2>;

  if (error) return <h2>{error}</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>All Notifications</h1>

      <NotificationFilter
        type={type}
        setType={setType}
      />

      {notifications.length === 0 ? (
        <p>No notifications found.</p>
      ) : (
        notifications.map((notification) => (
          <NotificationCard
            key={notification.id}
            notification={{
              ...notification,
              read: readNotifications.includes(notification.id),
            }}
            onRead={markAsRead}
          />
        ))
      )}

      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
}

export default NotificationsPage;