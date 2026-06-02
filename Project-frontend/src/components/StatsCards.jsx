import React from "react";
import { Store, ShoppingBag, Package, Clock, Bell } from "lucide-react";

const StatsCards = ({
  myListingsCount,
  myRentalsCount,
  activeListings,
  totalRentalDays,
  pendingRequests,
}) => {
  const cards = [
    {
      icon: Store,
      iconBg: "bg-emerald-100 group-hover:bg-emerald-500",
      iconColor: "text-emerald-600 group-hover:text-white",
      value: myListingsCount,
      label: "My Listings",
      subLabel: "Items you've listed",
    },
    {
      icon: ShoppingBag,
      iconBg: "bg-blue-100 group-hover:bg-blue-500",
      iconColor: "text-blue-600 group-hover:text-white",
      value: myRentalsCount,
      label: "Active Rentals",
      subLabel: "Items you're renting",
    },
    {
      icon: Package,
      iconBg: "bg-purple-100 group-hover:bg-purple-500",
      iconColor: "text-purple-600 group-hover:text-white",
      value: activeListings,
      label: "Available Now",
      subLabel: "Ready for rent",
    },
    {
      icon: Clock,
      iconBg: "bg-orange-100 group-hover:bg-orange-500",
      iconColor: "text-orange-600 group-hover:text-white",
      value: totalRentalDays,
      label: "Rental Days",
      subLabel: "Days completed",
    },
    {
      icon: Bell,
      iconBg: "bg-pink-100 group-hover:bg-pink-500",
      iconColor: "text-pink-600 group-hover:text-white",
      value: pendingRequests,
      label: "Pending Requests",
      subLabel: "Awaiting response",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
      {cards.map((card, index) => (
        <div
          key={index}
          className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer border border-slate-100"
        >
          <div className="flex items-center justify-between mb-3">
            <div
              className={`w-12 h-12 rounded-xl ${card.iconBg} transition-colors duration-300 flex items-center justify-center`}
            >
              <card.icon
                size={24}
                className={`${card.iconColor} transition-colors duration-300`}
              />
            </div>
            <span className="text-3xl font-bold text-slate-800">{card.value}</span>
          </div>
          <p className="text-slate-600 font-medium">{card.label}</p>
          <p className="text-xs text-slate-400 mt-1">{card.subLabel}</p>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;