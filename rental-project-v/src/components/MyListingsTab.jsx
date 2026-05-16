// src/pages/UserDashboard/MyListingsTab.jsx
// What this does: Shows user's listed items with edit/delete options

import React, { useState } from "react";
import { Package, MapPin, Calendar, Trash2, CheckCircle, Plus } from "lucide-react";
import Button from "./Button";

const MyListingsTab = ({ listings, onDelete, onViewDetails, onNavigate }) => {
  const [hoveredItem, setHoveredItem] = useState(null);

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

  if (listings.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Package className="h-12 w-12 text-emerald-600" />
        </div>
        <p className="text-slate-500 text-lg mb-2">No listings yet</p>
        <p className="text-slate-400 mb-6">Start earning by listing your first item</p>
        <Button onClick={() => onNavigate("/add-item")} variant="primary">
          <Plus size={18} className="inline mr-1" /> List Your First Item
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {listings.map((item, index) => (
        <div
          key={item._id}
          className={`group border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white ${
            hoveredItem === item._id ? "ring-2 ring-[#2A3D25] ring-opacity-50" : ""
          }`}
          onMouseEnter={() => setHoveredItem(item._id)}
          onMouseLeave={() => setHoveredItem(null)}
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          <div className="flex">
            {/* Image */}
            <div className="w-32 h-32 flex-shrink-0 overflow-hidden bg-slate-100">
              <img
                src={item.image || "https://picsum.photos/id/1015/600/400"}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* Details */}
            <div className="flex-1 p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold text-slate-900 group-hover:text-[#2A3D25] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">{item.category}</p>
                </div>
                <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                  <CheckCircle size={10} className="inline mr-1" /> Available
                </span>
              </div>

              <div className="space-y-1 mb-3">
                <p className="text-sm text-slate-600">
                  <MapPin size={12} className="inline mr-1" /> {item.location}
                </p>
                <p className="text-base font-bold text-[#2A3D25]">
                  Rs. {formatPrice(item.price)}
                  <span className="text-xs font-normal text-slate-500">/day</span>
                </p>
                <p className="text-xs text-slate-500">
                  <Calendar size={10} className="inline mr-1" /> Listed: {formatDate(item.createdAt)}
                </p>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onDelete(item._id)}
                  className="flex-1 text-red-600 hover:bg-red-50 border-red-200"
                >
                  <Trash2 size={14} className="inline mr-1" /> Remove
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => onViewDetails(item)}
                  className="flex-1 bg-[#2A3D25] hover:bg-[#1E3D1A]"
                >
                  View Details
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MyListingsTab;