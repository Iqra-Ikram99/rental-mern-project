import { useState, useEffect, useCallback } from "react";
import {
  getUserItems,
  getCurrentUser,
  getUserOrders,
  getReceivedRequests,
} from "../services/api";

const useDashboardData = (navigate) => {
  const [myListings, setMyListings] = useState([]);
  const [myRentals, setMyRentals] = useState([]);
  const [rentalRequests, setRentalRequests] = useState([]);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadUserData = useCallback(async () => {
    try {
      const response = await getCurrentUser();
      setUserData(response.data.user);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      return response.data.user;
    } catch (error) {
      console.error("Error loading user data:", error);
      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("user");
        navigate("/login");
      }
      return null;
    }
  }, [navigate]);

  const loadUserListings = useCallback(async () => {
    try {
      const response = await getUserItems();
      setMyListings(response.data.data || []);
    } catch (error) {
      console.error("Error loading listings:", error);
      setMyListings([]);
    }
  }, []);

  const loadUserRentals = useCallback(async () => {
    try {
      const response = await getUserOrders();
      const rentals = [];

      if (response.data.data && response.data.data.length > 0) {
        response.data.data.forEach((order) => {
          order.items.forEach((item) => {
            rentals.push({
              _id: order._id + "_" + item.itemId,
              orderId: order._id,
              name: item.name,
              price: item.price,
              quantity: item.quantity,
              totalAmount: item.price * item.quantity,
              category: item.category,
              image: item.image,
              location: item.location || "N/A",
              rentalDays: item.quantity,
              rentalDate: order.createdAt,
              status: order.status,
              paymentMethod: order.paymentMethod,
              transactionId: order.transactionId,
            });
          });
        });
      }

      setMyRentals(rentals);
    } catch (error) {
      console.error("Error loading rentals:", error);
      setMyRentals([]);
    }
  }, []);

  const loadRentalRequests = useCallback(async () => {
    try {
      const response = await getReceivedRequests();
      setRentalRequests(response.data.data || []);
    } catch (error) {
      console.error("Error loading rental requests:", error);
      setRentalRequests([]);
    }
  }, []);

  // Main data loading function
  const loadAllData = useCallback(async () => {
    setLoading(true);
    
    try {
      await Promise.all([
        loadUserData(),
        loadUserListings(),
        loadUserRentals(),
        loadRentalRequests(),
      ]);
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    } finally {
      setLoading(false);
    }
  }, [loadUserData, loadUserListings, loadUserRentals, loadRentalRequests]);

  // Auto-load on mount
  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  return {
    myListings,
    myRentals,
    rentalRequests,
    userData,
    loading,
    refreshData: loadAllData,
    refreshUserRentals: loadUserRentals,
    refreshRentalRequests: loadRentalRequests,
    setMyListings, // For delete/update operations
  };
};

export default useDashboardData;