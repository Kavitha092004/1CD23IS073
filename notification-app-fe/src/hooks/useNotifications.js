import { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notifications";

const useNotifications = (
  page = 1,
  limit = 10,
  type = ""
) => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const getNotifications = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await fetchNotifications(page, limit, type);

        // If API returns { notifications: [...] }
        setNotifications(data.notifications || data);

      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    getNotifications();
  }, [page, limit, type]);

  return {
    notifications,
    loading,
    error,
  };
};

export default useNotifications;