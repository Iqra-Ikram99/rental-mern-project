// src/pages/UserDashboard/MyRentalsTab.jsx
// What this does: Shows items the user is currently renting

import React from "react";
import { ShoppingBag, MapPin, Calendar, Clock, Truck } from "lucide-react";
import Button from "./Button";

const MyRentalsTab = ({ rentals, onNavigate }) => {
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

  if (rentals.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <ShoppingBag className="h-12 w-12 text-blue-600" />
        </div>
        <p className="text-slate-500 text-lg mb-2">No rentals yet</p>
        <p className="text-slate-400 mb-6">Start exploring items to rent</p>
        <Button onClick={() => onNavigate("/browse")} variant="primary">
          Browse Items to Rent
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {rentals.map((rental, index) => (
        <div
          key={rental._id}
          className="group border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white"
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          <div className="flex">
            {/* Image */}
            <div className="w-32 h-32 flex-shrink-0 overflow-hidden bg-slate-100">
              <img
                src={rental.image || "https://picsum.photos/id/1015/600/400"}
                alt={rental.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* Details */}
            <div className="flex-1 p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold text-slate-900 group-hover:text-[#2A3D25] transition-colors">
                    {rental.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">{rental.category}</p>
                </div>
                <span className="px-2 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                  <Truck size={10} className="inline mr-1" /> Active
                </span>
              </div>

              <div className="space-y-1 mb-3">
                <p className="text-sm text-slate-600">
                  <MapPin size={12} className="inline mr-1" /> {rental.location}
                </p>
                <p className="text-sm font-semibold text-[#2A3D25]">
                  Rs. {formatPrice(rental.price)}
                  <span className="text-xs font-normal text-slate-500">/day</span>
                </p>
                <p className="text-xs text-slate-500">
                  <Calendar size={10} className="inline mr-1" /> Rented: {formatDate(rental.rentalDate)}
                </p>
                <p className="text-xs text-slate-500">
                  <Clock size={10} className="inline mr-1" /> {rental.rentalDays} days • Total: Rs. {formatPrice(rental.totalAmount)}
                </p>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => alert("Contact seller for return details")}
                  className="flex-1"
                >
                  Return Item
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => window.open(`/orders/${rental.orderId}`, "_blank")}
                  className="flex-1 bg-[#2A3D25] hover:bg-[#1E3D1A]"
                >
                  View Order
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MyRentalsTab;