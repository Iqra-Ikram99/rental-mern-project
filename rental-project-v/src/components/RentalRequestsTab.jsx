import React from "react";
import { Clock, CheckCircle, XCircle, Bell, Phone } from "lucide-react";
import Button from "./Button";

const RentalRequestsTab = ({ requests, onUpdateStatus }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-PK").format(price);
  };

  if (requests.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Bell className="h-12 w-12 text-purple-600" />
        </div>
        <p className="text-slate-500 text-lg mb-2">No rental requests yet</p>
        <p className="text-slate-400 mb-6">
          When someone requests to rent your item, it will appear here
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {requests.map((request, index) => (
        <div
          key={request._id}
          className="border border-slate-200 rounded-2xl p-4 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white"
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          <div className="flex flex-col md:flex-row gap-4">
            
            {/* Status Badge */}
            <div className="md:w-24 flex-shrink-0">
              <span
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium ${
                  request.status === "pending"
                    ? "bg-yellow-100 text-yellow-800"
                    : request.status === "approved"
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {request.status === "pending" && <Clock size={12} />}
                {request.status === "approved" && <CheckCircle size={12} />}
                {request.status === "rejected" && <XCircle size={12} />}
                {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
              </span>
            </div>

            {/* Request Details */}
            <div className="flex-grow">
              <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {request.itemName}
                  </h3>
                  <p className="text-sm text-slate-500">
                    From: {request.renterName} • {request.renterEmail}
                  </p>
                </div>
                <p className="text-sm text-slate-500">
                  {new Date(request.createdAt).toLocaleDateString()}
                </p>
              </div>

              {/* Date and Price Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3 text-sm">
                <div>
                  <p className="text-xs text-slate-400">Start Date</p>
                  <p className="font-medium text-slate-700">
                    {new Date(request.startDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">End Date</p>
                  <p className="font-medium text-slate-700">
                    {new Date(request.endDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Total Days</p>
                  <p className="font-medium text-slate-700">{request.totalDays} days</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Total Amount</p>
                  <p className="font-bold text-[#2A3D25]">
                    Rs. {formatPrice(request.totalAmount)}
                  </p>
                </div>
              </div>

              {/* Message from Renter */}
              {request.message && (
                <div className="bg-slate-50 rounded-xl p-3 mb-3">
                  <p className="text-xs text-slate-500 mb-1">Message from renter:</p>
                  <p className="text-sm text-slate-700">{request.message}</p>
                </div>
              )}

              {/* Phone Number */}
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                <Phone size={12} />
                <span>{request.renterPhone}</span>
              </div>

              {/* Action Buttons (only for pending requests) */}
              {request.status === "pending" && (
                <div className="flex gap-3 mt-3">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => onUpdateStatus(request._id, "approved")}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <CheckCircle size={14} className="inline mr-1" /> Approve
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onUpdateStatus(request._id, "rejected")}
                    className="border-red-500 text-red-600 hover:bg-red-50"
                  >
                    <XCircle size={14} className="inline mr-1" /> Reject
                  </Button>
                </div>
              )}

              {/* Response Time for resolved requests */}
              {request.status !== "pending" && request.respondedAt && (
                <p className="text-xs text-slate-400 mt-2">
                  Responded on: {new Date(request.respondedAt).toLocaleDateString()}
                </p>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RentalRequestsTab;