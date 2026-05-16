// src/pages/Orders.jsx
// What this does: Shows user's order history (past rentals they've paid for)
// Links to: api.js (getUserOrders), Browse.jsx (via "Browse Items"),
//           Login.jsx (if not logged in)

import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, ArrowLeft, Clock, CheckCircle } from 'lucide-react';
import Button from '../components/Button';
import { getUserOrders } from '../services/api';

const Orders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in
  useEffect(() => {
    const token = localStorage.getItem('token');
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    if (!token || !isLoggedIn) {
      alert('Please login first to view your orders');
      navigate('/login');
    }
  }, [navigate]);

  // Load orders from backend - wrapped in useCallback to prevent recreation
  const loadOrders = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getUserOrders();
      console.log('Orders response:', response.data);
      
      // Handle different response structures
      let ordersData = [];
      if (response.data?.data) {
        ordersData = response.data.data;
      } else if (Array.isArray(response.data)) {
        ordersData = response.data;
      } else if (response.data?.orders) {
        ordersData = response.data.orders;
      }
      
      setOrders(ordersData || []);
    } catch (error) {
      console.error('Error loading orders:', error);
      if (error.response?.status === 401) {
        alert('Session expired. Please login again.');
        navigate('/login');
      }
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  // Load orders when component mounts
  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  // Format price with commas (e.g., 1500 → 1,500)
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PK').format(price);
  };

  // Format date to readable format (e.g., "January 1, 2024")
  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-PK', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Get short order ID (last 8 characters) with fallback
  const getShortOrderId = (orderId) => {
    if (!orderId) return 'Unknown';
    if (orderId.length <= 8) return orderId;
    return orderId.slice(-8);
  };

  // Loading screen
  if (loading) {
    return (
      <div className="pt-24 pb-16 bg-slate-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Header with Back Button */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-all duration-300 hover:-translate-x-1"
          >
            <ArrowLeft size={20} />
            Back
          </button>
          <h1 className="text-3xl font-bold text-slate-900">My Orders</h1>
        </div>

        {/* Empty Orders State */}
        {orders.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
            <Package className="w-20 h-20 text-slate-300 mx-auto mb-4" />
            <p className="text-xl text-slate-500 mb-2">No orders yet</p>
            <p className="text-slate-400 mb-6">Start renting items to see your orders here</p>
            <Button onClick={() => navigate('/browse')} variant="primary">
              Browse Items
            </Button>
          </div>
        ) : (
          // Orders List
          <div className="space-y-4">
            {orders.map((order) => (
              <div 
                key={order._id} 
                className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                {/* Order Header */}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-sm text-slate-500">
                      Order #{getShortOrderId(order._id)}
                    </p>
                    <p className="text-sm text-slate-500">
                      {formatDate(order.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {order.paymentStatus === 'completed' ? (
                      <span className="flex items-center gap-1 text-emerald-600 text-sm bg-emerald-50 px-2 py-1 rounded-full">
                        <CheckCircle size={14} /> Paid
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-yellow-600 text-sm bg-yellow-50 px-2 py-1 rounded-full">
                        <Clock size={14} /> Pending
                      </span>
                    )}
                  </div>
                </div>

                {/* Order Items */}
                <div className="space-y-2 mb-4">
                  {order.items && order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm">
                      <span className="text-slate-700">
                        {item.name} <span className="text-slate-400">x{item.quantity}</span>
                      </span>
                      <span className="font-medium text-slate-900">
                        Rs. {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Order Footer */}
                <div className="border-t border-slate-100 pt-3 flex justify-between items-center">
                  <div>
                    <p className="text-sm text-slate-500">
                      Payment: <span className="capitalize">{order.paymentMethod}</span>
                    </p>
                    {order.transactionId && (
                      <p className="text-xs text-slate-400">
                        TXN: {order.transactionId}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate-500">Total Amount</p>
                    <p className="text-xl font-bold text-emerald-600">
                      Rs. {formatPrice(order.totalAmount)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;