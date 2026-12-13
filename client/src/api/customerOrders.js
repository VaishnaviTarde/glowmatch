import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

const API = `${API_BASE_URL}/api/customer-orders`;

export async function getMyOrders() {
  const token = localStorage.getItem("glowmatch-customer-token");

  if (!token) {
    throw new Error("Please log in to view your orders.");
  }

  const response = await axios.get(`${API}/my-orders`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data.orders || [];
}