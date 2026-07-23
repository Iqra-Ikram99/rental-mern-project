// src/services/api.js
import axios from "axios";

const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Don't clear token for these endpoints - they may not be ready
    const ignoreUrls = [
      "/notifications",
      "/rental-requests/sent",
      "/rental-requests/approved",
      "/rental-requests/received",
    ];

    const shouldIgnore = ignoreUrls.some((url) =>
      error.config?.url?.includes(url)
    );

    if (shouldIgnore) {
      return Promise.reject(error);
    }

    if (error.response?.status === 401) {
      const currentPath = window.location.pathname;

      if (currentPath !== "/login" && currentPath !== "/signup") {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("isLoggedIn");
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);

// ========== ITEMS API ==========

export const getItems = async (searchTerm, category, city) => {
  let url = "/items";
  const params = new URLSearchParams();

  if (searchTerm) params.append("search", searchTerm);
  if (category && category !== "All") {
    params.append("category", category);
  }
  if (city && city !== "All") {
    params.append("city", city);
  }

  if (params.toString()) {
    url += `?${params.toString()}`;
  }

  try {
    return await api.get(url);
  } catch (error) {
    console.error("Error fetching items:", error);
    throw error;
  }
};

export const getItemById = async (id) => {
  try {
    return await api.get(`/items/${id}`);
  } catch (error) {
    console.error("Error fetching item:", error);
    throw error;
  }
};

export const createItem = async (itemData) => {
  try {
    return await api.post("/items", itemData);
  } catch (error) {
    console.error("Error creating item:", error);
    throw error;
  }
};

export const updateItem = async (id, itemData) => {
  try {
    return await api.put(`/items/${id}`, itemData);
  } catch (error) {
    console.error("Error updating item:", error);
    throw error;
  }
};

export const deleteItem = async (id) => {
  try {
    return await api.delete(`/items/${id}`);
  } catch (error) {
    console.error("Error deleting item:", error);
    throw error;
  }
};

export const getUserItems = async () => {
  try {
    return await api.get("/items/user/my-items");
  } catch (error) {
    console.error("Error fetching user items:", error);
    throw error;
  }
};

// ========== CART API ==========

export const addToCart = async (item) => {
  try {
    return await api.post("/cart", item);
  } catch (error) {
    console.error("Error adding to cart:", error);
    throw error;
  }
};

export const getCart = async () => {
  try {
    return await api.get("/cart");
  } catch (error) {
    console.error("Error fetching cart:", error);
    throw error;
  }
};

export const removeFromCart = async (itemId) => {
  try {
    return await api.delete(`/cart/${itemId}`);
  } catch (error) {
    console.error("Error removing from cart:", error);
    throw error;
  }
};

export const updateCartQuantity = async (itemId, quantity) => {
  try {
    return await api.put(`/cart/${itemId}`, { quantity });
  } catch (error) {
    console.error("Error updating cart quantity:", error);
    throw error;
  }
};

export const clearCart = async () => {
  try {
    return await api.delete("/cart");
  } catch (error) {
    console.error("Error clearing cart:", error);
    throw error;
  }
};

// ========== AUTH API ==========

export const login = async (credentials) => {
  try {
    return await api.post("/auth/login", credentials);
  } catch (error) {
    console.error("Error logging in:", error);
    throw error;
  }
};

export const register = async (userData) => {
  try {
    return await api.post("/auth/register", userData);
  } catch (error) {
    console.error("Error registering:", error);
    throw error;
  }
};

export const getCurrentUser = async () => {
  try {
    return await api.get("/auth/me");
  } catch (error) {
    console.error("Error fetching user:", error);
    throw error;
  }
};

export const logout = async () => {
  try {
    return await api.post("/auth/logout");
  } catch (error) {
    console.error("Error logging out:", error);
    throw error;
  }
};

// ========== ORDERS API ==========

export const createOrder = async (orderData) => {
  try {
    return await api.post("/orders", orderData);
  } catch (error) {
    console.error("Error creating order:", error);
    throw error;
  }
};

export const getUserOrders = async () => {
  try {
    return await api.get("/orders/user");
  } catch (error) {
    console.error("Error fetching user orders:", error);
    throw error;
  }
};

export const getOrderById = async (id) => {
  try {
    return await api.get(`/orders/${id}`);
  } catch (error) {
    console.error("Error fetching order:", error);
    throw error;
  }
};

// ========== RENTAL REQUESTS API ==========

export const createRentalRequest = async (requestData) => {
  try {
    return await api.post("/rental-requests", requestData);
  } catch (error) {
    console.error("Error creating rental request:", error);
    throw error;
  }
};

export const getReceivedRequests = async () => {
  try {
    return await api.get("/rental-requests/received");
  } catch (error) {
    console.error("Error fetching received requests:", error);
    throw error;
  }
};

export const getSentRequests = async () => {
  try {
    return await api.get("/rental-requests/sent");
  } catch (error) {
    console.error("Error fetching sent requests:", error);
    throw error;
  }
};

export const updateRequestStatus = async (requestId, status) => {
  try {
    return await api.put(`/rental-requests/${requestId}/status`, {
      status,
    });
  } catch (error) {
    console.error("Error updating request:", error);
    throw error;
  }
};

export const cancelRequest = async (requestId) => {
  try {
    return await api.delete(`/rental-requests/${requestId}`);
  } catch (error) {
    console.error("Error cancelling request:", error);
    throw error;
  }
};

// ========== NOTIFICATIONS API ==========

export const getNotifications = async () => {
  try {
    return await api.get("/notifications");
  } catch (error) {
    console.error("Error fetching notifications:", error);
    throw error;
  }
};

export const markNotificationAsRead = async (notificationId) => {
  try {
    return await api.put(`/notifications/${notificationId}/read`);
  } catch (error) {
    console.error("Error marking notification as read:", error);
    throw error;
  }
};

export const markAllNotificationsAsRead = async () => {
  try {
    return await api.put("/notifications/read-all");
  } catch (error) {
    console.error("Error marking all as read:", error);
    throw error;
  }
};

export const getApprovedRequests = async () => {
  try {
    return await api.get("/rental-requests/approved");
  } catch (error) {
    console.error("Error fetching approved requests:", error);
    throw error;
  }
};

export default api;