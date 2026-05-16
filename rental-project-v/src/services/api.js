// src/services/api.js
import axios from "axios";

// Create main API client with base URL
// Your backend should be running on http://localhost:5000
const api = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// ---------- REQUEST INTERCEPTOR ----------
// Runs before every API call
// Automatically adds the auth token to every request if user is logged in
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ---------- RESPONSE INTERCEPTOR ----------
// Runs after every API response
// If backend says "Unauthorized (401)", automatically log user out
api.interceptors.response.use(
  (response) => response, // All good? Just return the response
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid - clear storage and send to login
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("isLoggedIn");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// ========== ITEMS API FUNCTIONS ==========
// For browsing, searching, and managing rental items

// Get all items - can filter by search term, category, or city
export const getItems = async (searchTerm, category, city) => {
  let url = '/items';
  const params = new URLSearchParams();
  
  if (searchTerm) params.append('search', searchTerm);
  if (category && category !== 'All') params.append('category', category);
  if (city && city !== 'All') params.append('city', city); // NEW: City filter
  
  if (params.toString()) {
    url += `?${params.toString()}`;
  }
  
  try {
    const response = await api.get(url);
    return response;
  } catch (error) {
    console.error('Error fetching items:', error);
    throw error;
  }
};

// Get a single item by its ID
export const getItemById = async (id) => {
  try {
    const response = await api.get(`/items/${id}`);
    return response;
  } catch (error) {
    console.error('Error fetching item:', error);
    throw error;
  }
};

// Create a new rental listing
export const createItem = async (itemData) => {
  try {
    const response = await api.post('/items', itemData);
    return response;
  } catch (error) {
    console.error('Error creating item:', error);
    throw error;
  }
};

// Update an existing item listing
export const updateItem = async (id, itemData) => {
  try {
    const response = await api.put(`/items/${id}`, itemData);
    return response;
  } catch (error) {
    console.error('Error updating item:', error);
    throw error;
  }
};

// Delete an item listing
export const deleteItem = async (id) => {
  try {
    const response = await api.delete(`/items/${id}`);
    return response;
  } catch (error) {
    console.error('Error deleting item:', error);
    throw error;
  }
};

// Get all items that the logged-in user has listed for rent
export const getUserItems = async () => {
  try {
    const response = await api.get('/items/user/my-items');
    return response;
  } catch (error) {
    console.error('Error fetching user items:', error);
    throw error;
  }
};

// ========== CART API FUNCTIONS ==========

// Add an item to user's cart
export const addToCart = async (item) => {
  try {
    const response = await api.post('/cart', item);
    return response;
  } catch (error) {
    console.error('Error adding to cart:', error);
    throw error;
  }
};

// Get current user's cart with all items
export const getCart = async () => {
  try {
    const response = await api.get('/cart');
    return response;
  } catch (error) {
    console.error('Error fetching cart:', error);
    throw error;
  }
};

// Remove a specific item from cart
export const removeFromCart = async (itemId) => {
  try {
    const response = await api.delete(`/cart/${itemId}`);
    return response;
  } catch (error) {
    console.error('Error removing from cart:', error);
    throw error;
  }
};

// Change quantity of an item in cart
export const updateCartQuantity = async (itemId, quantity) => {
  try {
    const response = await api.put(`/cart/${itemId}`, { quantity });
    return response;
  } catch (error) {
    console.error('Error updating cart quantity:', error);
    throw error;
  }
};

// Remove everything from cart (used after checkout)
export const clearCart = async () => {
  try {
    const response = await api.delete('/cart');
    return response;
  } catch (error) {
    console.error('Error clearing cart:', error);
    throw error;
  }
};

// ========== AUTH API FUNCTIONS ==========
// For user registration, login, and profile

// Log user in with email and password
export const login = async (credentials) => {
  try {
    const response = await api.post('/auth/login', credentials);
    return response;
  } catch (error) {
    console.error('Error logging in:', error);
    throw error;
  }
};

// Create a new user account
export const register = async (userData) => {
  try {
    const response = await api.post('/auth/register', userData);
    return response;
  } catch (error) {
    console.error('Error registering:', error);
    throw error;
  }
};

// Get logged-in user's profile data
export const getCurrentUser = async () => {
  try {
    const response = await api.get('/auth/me');
    return response;
  } catch (error) {
    console.error('Error fetching user:', error);
    throw error;
  }
};

// Log user out on the backend (optional, still clears frontend)
export const logout = async () => {
  try {
    const response = await api.post('/auth/logout');
    return response;
  } catch (error) {
    console.error('Error logging out:', error);
    throw error;
  }
};

// ========== ORDERS API FUNCTIONS ==========
// For completed rental orders/payments

// Create a new order from cart items
export const createOrder = async (orderData) => {
  try {
    const response = await api.post('/orders', orderData);
    return response;
  } catch (error) {
    console.error('Error creating order:', error);
    throw error;
  }
};

// Get all orders for the logged-in user
export const getUserOrders = async () => {
  try {
    const response = await api.get('/orders/user');
    return response;
  } catch (error) {
    console.error('Error fetching user orders:', error);
    throw error;
  }
};

// Get a single order by its ID
export const getOrderById = async (id) => {
  try {
    const response = await api.get(`/orders/${id}`);
    return response;
  } catch (error) {
    console.error('Error fetching order:', error);
    throw error;
  }
};

// ========== RENTAL REQUESTS API FUNCTIONS ==========
// For the peer-to-peer rental negotiation

// Renter submits a request to rent an item from owner
export const createRentalRequest = async (requestData) => {
  try {
    const response = await api.post('/rental-requests', requestData);
    return response;
  } catch (error) {
    console.error('Error creating rental request:', error);
    throw error;
  }
};

// Get all requests made to items I own (as an owner)
export const getReceivedRequests = async () => {
  try {
    const response = await api.get('/rental-requests/received');
    return response;
  } catch (error) {
    console.error('Error fetching received requests:', error);
    throw error;
  }
};

// Get all requests I have sent (as a renter)
export const getSentRequests = async () => {
  try {
    const response = await api.get('/rental-requests/sent');
    return response;
  } catch (error) {
    console.error('Error fetching sent requests:', error);
    throw error;
  }
};

// Owner approves or rejects a rental request
export const updateRequestStatus = async (requestId, status) => {
  try {
    const response = await api.put(`/rental-requests/${requestId}/status`, { status });
    return response;
  } catch (error) {
    console.error('Error updating request:', error);
    throw error;
  }
};

// Renter cancels their request before owner responds
export const cancelRequest = async (requestId) => {
  try {
    const response = await api.delete(`/rental-requests/${requestId}`);
    return response;
  } catch (error) {
    console.error('Error cancelling request:', error);
    throw error;
  }
};

// ========== NOTIFICATIONS API FUNCTIONS ==========
// Add this section to your api.js file

// Get all notifications for logged-in user
export const getNotifications = async () => {
  try {
    const response = await api.get('/notifications');
    return response;
  } catch (error) {
    console.error('Error fetching notifications:', error);
    throw error;
  }
};

// Mark a notification as read
export const markNotificationAsRead = async (notificationId) => {
  try {
    const response = await api.put(`/notifications/${notificationId}/read`);
    return response;
  } catch (error) {
    console.error('Error marking notification as read:', error);
    throw error;
  }
};

// Mark all notifications as read
export const markAllNotificationsAsRead = async () => {
  try {
    const response = await api.put('/notifications/read-all');
    return response;
  } catch (error) {
    console.error('Error marking all notifications as read:', error);
    throw error;
  }
};

// Create a notification (called by backend when request status changes)
// This is typically handled by backend, but we'll add frontend function
export const createNotification = async (notificationData) => {
  try {
    const response = await api.post('/notifications', notificationData);
    return response;
  } catch (error) {
    console.error('Error creating notification:', error);
    throw error;
  }
};

// Check if user has approved request for an item (for checkout)
export const checkApprovedRequest = async (itemId) => {
  try {
    const response = await api.get(`/rental-requests/check-approved/${itemId}`);
    return response;
  } catch (error) {
    console.error('Error checking approved request:', error);
    throw error;
  }
};

// Get all approved requests for current user (for checkout)
export const getApprovedRequests = async () => {
  try {
    const response = await api.get('/rental-requests/approved');
    return response;
  } catch (error) {
    console.error('Error fetching approved requests:', error);
    throw error;
  }
};

export default api;