import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_ACCESS_TOKEN}`,
    "Content-Type": "application/json",
  },
});

export const fetchNotifications = async (
  page = 1,
  limit = 10,
  type = ""
) => {
  const response = await api.get("/notifications", {
    params: {
      page,
      limit,
      notification_type: type || undefined,
    },
  });

  console.log("URL:", response.request?.responseURL);
  console.log("Status:", response.status);
  console.log("Data:", response.data);

  return response.data;
};