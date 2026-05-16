import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowLeft, CreditCard, AlertCircle } from 'lucide-react';
import Heading from '../components/Heading';
import Button from '../components/Button';
import { getCart, removeFromCart, updateCartQuantity, clearCart } from '../services/api';

const Cart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check authentication first (runs once on mount)
  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const token = localStorage.getItem('token');
    
    if (!loggedIn || !token) {
      alert('Please login first to view your cart');
      navigate('/login');
      return;
    }
    
    setIsLoggedIn(true);
    setIsVisible(true);
  }, [navigate]);

  // Load cart data from backend API - wrapped in useCallback to prevent recreation
  const loadCartFromBackend = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getCart();
      console.log('Cart data:', response.data);
      
      // Handle different response structures
      let items = [];
      
      if (response.data?.data?.items) {
        items = response.data.data.items;
      } else if (response.data?.items) {
        items = response.data.items;
      } else if (Array.isArray(response.data)) {
        items = response.data;
      }
      
      setCartItems(items || []);
      
      // Update navbar cart count
      window.dispatchEvent(new Event('authChanged'));
      
    } catch (error) {
      console.error('Error loading cart:', error);
      if (error.response?.status === 401) {
        alert('Session expired. Please login again.');
        navigate('/login');
      }
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  // Load cart when component mounts or when loadCartFromBackend changes
  useEffect(() => {
    if (isLoggedIn) {
      loadCartFromBackend();
    }
  }, [isLoggedIn, loadCartFromBackend]);

  // Format price with commas (e.g., 1500 → 1,500)
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PK').format(price);
  };

  // Remove single item from cart
  const handleRemoveFromCart = async (itemId) => {
    try {
      await removeFromCart(itemId);
      await loadCartFromBackend(); // Reload cart after removal
      alert('Item removed from cart');
    } catch (error) {
      console.error('Error removing item:', error);
      alert('Failed to remove item');
    }
  };

  // Change quantity (number of rental days) for an item
  const handleUpdateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    try {
      await updateCartQuantity(itemId, newQuantity);
      await loadCartFromBackend(); // Reload cart after update
    } catch (error) {
      console.error('Error updating quantity:', error);
      alert('Failed to update quantity');
    }
  };

  // Remove all items from cart
  const handleClearCart = async () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      try {
        await clearCart();
        await loadCartFromBackend(); // Reload cart after clearing
        alert('Cart cleared successfully');
      } catch (error) {
        console.error('Error clearing cart:', error);
        alert('Failed to clear cart');
      }
    }
  };

  // Calculate total price (price × quantity for all items)
  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * (item.quantity || 1)), 0);
  };

  // Calculate total rental days (sum of all quantities)
  const getTotalDays = () => {
    return cartItems.reduce((total, item) => total + (item.quantity || 1), 0);
  };

  // Get number of unique items in cart
  const getTotalItems = () => {
    return cartItems.length;
  };

  // Go to checkout page
  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    navigate('/checkout');
  };

  // Loading screen
  if (loading) {
    return (
      <div className="pt-24 pb-16 bg-slate-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading your cart...</p>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return null;
  }

  return (
    <div className="pt-24 pb-16 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header with Back button and Clear All */}
        <div className={`flex items-center justify-between mb-8 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
        }`}>
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all duration-300 hover:-translate-x-1"
          >
            <ArrowLeft size={20} />
            Back
          </button>
          <Heading level={1}>My Cart</Heading>
          {cartItems.length > 0 && (
            <button
              onClick={handleClearCart}
              className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors text-sm"
            >
              Clear All
            </button>
          )}
        </div>

        {/* Empty Cart State */}
        {cartItems.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-slate-800 rounded-3xl">
            <ShoppingBag className="w-20 h-20 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
            <p className="text-xl text-slate-500 dark:text-slate-400 mb-2">Your cart is empty</p>
            <p className="text-slate-400 dark:text-slate-500 mb-6">Start adding items to rent!</p>
            <Button onClick={() => navigate('/browse')} variant="primary">
              Browse Items
            </Button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Cart Items List - Left Column */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item, index) => (
                <div
                  key={item._id || item.itemId}
                  className="bg-white dark:bg-slate-800 rounded-2xl p-4 flex gap-4 transition-all duration-500 hover:shadow-lg"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Item Image */}
                  <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-slate-100 dark:bg-slate-700">
                    <img
                      src={item.image || 'https://picsum.photos/id/1015/600/400'}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Item Details */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-slate-900 dark:text-white text-lg">
                          {item.name}
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {item.category} • {item.location}
                        </p>
                      </div>
                      {/* Remove Button */}
                      <button
                        onClick={() => handleRemoveFromCart(item.itemId)}
                        className="text-red-500 hover:text-red-600 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    {/* Quantity Controls and Price */}
                    <div className="flex justify-between items-center mt-3">
                      <div className="flex items-center gap-3">
                        <span className="text-slate-600 dark:text-slate-300 text-sm">Quantity (days):</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleUpdateQuantity(item.itemId, (item.quantity || 1) - 1)}
                            className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                          >
                            -
                          </button>
                          <span className="w-8 text-center text-slate-900 dark:text-white">
                            {item.quantity || 1}
                          </span>
                          <button
                            onClick={() => handleUpdateQuantity(item.itemId, (item.quantity || 1) + 1)}
                            className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-slate-500 dark:text-slate-400">Price per day</p>
                        <p className="font-semibold text-emerald-600 dark:text-emerald-400">
                          Rs. {formatPrice(item.price)}
                        </p>
                      </div>
                    </div>

                    {/* Item Subtotal */}
                    <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-700">
                      <div className="flex justify-between">
                        <span className="text-sm text-slate-600 dark:text-slate-300">Subtotal:</span>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          Rs. {formatPrice(item.price * (item.quantity || 1))}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary - Right Column (sticky) */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 h-fit sticky top-24">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Order Summary</h3>
              
              {/* Summary Details */}
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Total Items:</span>
                  <span className="font-medium">{getTotalItems()} items</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Total Rental Days:</span>
                  <span className="font-medium">{getTotalDays()} days</span>
                </div>
                <div className="border-t border-slate-200 dark:border-slate-700 pt-3 mt-3">
                  <div className="flex justify-between text-lg font-semibold text-slate-900 dark:text-white">
                    <span>Total Amount:</span>
                    <span className="text-emerald-600 dark:text-emerald-400">
                      Rs. {formatPrice(getTotalPrice())}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <Button
                onClick={handleCheckout}
                variant="primary"
                size="lg"
                className="w-full mb-3 transition-all duration-300 hover:scale-105"
              >
                <CreditCard size={18} className="mr-2" />
                Proceed to Checkout
              </Button>

              <Button
                onClick={() => navigate('/browse')}
                variant="outline"
                size="lg"
                className="w-full transition-all duration-300 hover:scale-105"
              >
                Continue Shopping
              </Button>

              {/* Info Note */}
              <div className="mt-4 flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400 bg-yellow-50 dark:bg-yellow-950/30 p-3 rounded-xl">
                <AlertCircle size={14} className="text-yellow-600 dark:text-yellow-500 mt-0.5 flex-shrink-0" />
                <p>Your cart is saved in your account. You can access it from any device after logging in.</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* CSS Animation */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.5s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default Cart;