// src/pages/UserDashboard/QuickStatsRow.jsx
// What this does: Shows earnings, member since, and trust score

import React from "react";
import { TrendingUp, Award, Shield } from "lucide-react";

const QuickStatsRow = ({ totalEarnings, memberSince }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-PK").format(price);
  };

  const formatDate = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-PK", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      {/* Total Earnings */}
      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-4 border border-emerald-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-emerald-700 text-sm font-medium">Total Earnings</p>
            <p className="text-2xl font-bold text-emerald-800">
              Rs. {formatPrice(totalEarnings)}
            </p>
          </div>
          <TrendingUp size={32} className="text-emerald-400" />
        </div>
      </div>

      {/* Member Since */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-4 border border-blue-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-700 text-sm font-medium">Member Since</p>
            <p className="text-lg font-semibold text-blue-800">
              {formatDate(memberSince)}
            </p>
          </div>
          <Award size={32} className="text-blue-400" />
        </div>
      </div>

      {/* Trust Score */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-4 border border-purple-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-purple-700 text-sm font-medium">Trust Score</p>
            <p className="text-2xl font-bold text-purple-800">98%</p>
          </div>
          <Shield size={32} className="text-purple-400" />
        </div>
      </div>
    </div>
  );
};

export default QuickStatsRow;