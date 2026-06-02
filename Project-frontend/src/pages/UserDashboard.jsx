import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ItemDetailsModal from "../components/ItemDetailsModal";
import { deleteItem, updateRequestStatus } from "../services/api";
import useDashboardData from "../hooks/useDashboardData";

import DashboardHeader from "../components/DashboardHeader";
import StatsCards from "../components/StatsCards";
import QuickStatsRow from "../components/QuickStatsRow";
import MyListingsTab from "../components/MyListingsTab";
import MyRentalsTab from "../components/MyRentalsTab";
import RentalRequestsTab from "../components/RentalRequestsTab";

const UserDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("my-listings");
  const [selectedItem, setSelectedItem] = useState(null);

  // Use custom hook for all data fetching
  const {
    myListings,
    myRentals,
    rentalRequests,
    userData,
    loading,
    refreshUserRentals,
    refreshRentalRequests,
    setMyListings,
  } = useDashboardData(navigate);

  // ========== EVENT HANDLERS ==========

  const handleDeleteListing = async (id) => {
    if (window.confirm("Are you sure you want to remove this listing?")) {
      try {
        await deleteItem(id);
        setMyListings((prev) => prev.filter((item) => item._id !== id));
        alert("Item deleted successfully!");
      } catch (error) {
        console.error("Error deleting item:", error);
        alert("Failed to delete item");
      }
    }
  };

  // Update request status - Backend will create notification for renter
  const handleUpdateRequestStatus = async (requestId, status) => {
    if (
      window.confirm(`Are you sure you want to ${status} this rental request?`)
    ) {
      try {
        await updateRequestStatus(requestId, status);

        // Show appropriate message
        const statusMessage =
          status === "approved"
            ? "approved! The renter has been notified."
            : "rejected! The renter has been notified.";

        alert(`Request ${statusMessage}`);

        // Refresh the rental requests list
        await refreshRentalRequests();

        // Dispatch events to trigger notifications and navbar update
        window.dispatchEvent(new Event("notificationChanged"));
        window.dispatchEvent(new Event("authChanged"));

        // If approved, also refresh user rentals
        if (status === "approved") {
          await refreshUserRentals();
        }
      } catch (error) {
        console.error("Error updating request:", error);
        alert(
          error.response?.data?.message || "Failed to update request status",
        );
      }
    }
  };

  const handleViewDetails = (item) => {
    setSelectedItem(item);
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("token");
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("user");
      navigate("/login");
    }
  };

  // Listen for rental added events
  React.useEffect(() => {
    const handleRentalAdded = () => {
      refreshUserRentals();
    };
    window.addEventListener("rentalAdded", handleRentalAdded);
    return () => window.removeEventListener("rentalAdded", handleRentalAdded);
  }, [refreshUserRentals]);

  // Listen for notification events to refresh
  React.useEffect(() => {
    const handleNotificationRefresh = () => {
      refreshRentalRequests();
    };
    window.addEventListener("notificationChanged", handleNotificationRefresh);
    return () =>
      window.removeEventListener(
        "notificationChanged",
        handleNotificationRefresh,
      );
  }, [refreshRentalRequests]);

  // ========== CALCULATE STATS ==========

  const totalEarnings = myListings.reduce(
    (total, item) => total + item.price * (item.rentalCount || 0),
    0,
  );
  const activeListings = myListings.filter(
    (l) => l.status === "available",
  ).length;
  const totalRentalDays = myRentals.reduce(
    (total, r) => total + r.rentalDays,
    0,
  );
  const pendingRequests = rentalRequests.filter(
    (r) => r.status === "pending",
  ).length;

  // ========== LOADING SCREEN ==========

  if (loading) {
    return (
      <div className="pt-24 pb-16 bg-gradient-to-br from-slate-50 via-white to-slate-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-[#2A3D25] mx-auto"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 bg-[#2A3D25] rounded-full animate-pulse"></div>
            </div>
          </div>
          <p className="mt-6 text-slate-600 font-medium">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (!userData) return null;

  // ========== MAIN RENDER ==========

  return (
    <div className="pt-20 pb-16 bg-gradient-to-br from-slate-50 via-white to-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header with Welcome Banner */}
        <DashboardHeader userData={userData} onLogout={handleLogout} />

        {/* Statistics Cards */}
        <StatsCards
          myListingsCount={myListings.length}
          myRentalsCount={myRentals.length}
          activeListings={activeListings}
          totalRentalDays={totalRentalDays}
          pendingRequests={pendingRequests}
        />

        {/* Quick Stats Row */}
        <QuickStatsRow
          totalEarnings={totalEarnings}
          memberSince={userData.createdAt}
        />

        {/* Tabs Container */}
        <div className="bg-white rounded-3xl shadow-sm overflow-hidden border border-slate-100">
          {/* Tab Buttons */}
          <div className="border-b border-slate-100 bg-slate-50/50">
            <div className="flex gap-2 p-2 flex-wrap">
              <button
                onClick={() => setActiveTab("my-listings")}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeTab === "my-listings"
                    ? "bg-[#2A3D25] text-white shadow-lg"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                📦 My Listings
                {myListings.length > 0 && (
                  <span className="ml-2 px-2 py-0.5 rounded-full text-xs bg-white/20">
                    {myListings.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab("my-rentals")}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeTab === "my-rentals"
                    ? "bg-[#2A3D25] text-white shadow-lg"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                🛍️ My Rentals
                {myRentals.length > 0 && (
                  <span className="ml-2 px-2 py-0.5 rounded-full text-xs bg-white/20">
                    {myRentals.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab("requests")}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeTab === "requests"
                    ? "bg-[#2A3D25] text-white shadow-lg"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                🔔 Rental Requests
                {pendingRequests > 0 && (
                  <span className="ml-2 px-2 py-0.5 rounded-full text-xs bg-red-500 text-white animate-pulse">
                    {pendingRequests}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === "my-listings" && (
              <MyListingsTab
                listings={myListings}
                onDelete={handleDeleteListing}
                onViewDetails={handleViewDetails}
                onNavigate={navigate}
              />
            )}

            {activeTab === "my-rentals" && (
              <MyRentalsTab rentals={myRentals} onNavigate={navigate} />
            )}

            {activeTab === "requests" && (
              <RentalRequestsTab
                requests={rentalRequests}
                onUpdateStatus={handleUpdateRequestStatus}
              />
            )}
          </div>
        </div>
      </div>

      {/* Item Details Modal */}
      {selectedItem && (
        <ItemDetailsModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </div>
  );
};

export default UserDashboard;
