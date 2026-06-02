// src/pages/UserDashboard/DashboardHeader.jsx
// What this does: Welcome banner with user info and action buttons

import React from "react";
import { useNavigate } from "react-router-dom";
import Button from "./Button";
import { Plus, LogOut } from "lucide-react";

const DashboardHeader = ({ userData, onLogout }) => {
  const navigate = useNavigate();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-[#2A3D25] to-[#3d5c36] text-white shadow-xl">
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="relative p-8 md:p-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <p className="text-emerald-100 text-sm font-medium mb-2">
              {getGreeting()}! 👋
            </p>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              {userData?.fullName}
            </h1>
            <p className="text-emerald-100 text-sm">
              Welcome back to your rental dashboard
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="secondary"
              size="md"
              onClick={() => navigate("/add-item")}
              className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30 hover:scale-105 transition-all"
            >
              <Plus size={18} className="inline mr-2" /> List Item
            </Button>
            <Button
              variant="outline"
              size="md"
              onClick={onLogout}
              className="border-white/30 text-white hover:bg-white/20 hover:scale-105 transition-all"
            >
              <LogOut size={18} className="inline mr-2" /> Logout
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 right-0 opacity-10 text-9xl">💰</div>
    </div>
  );
};

export default DashboardHeader;