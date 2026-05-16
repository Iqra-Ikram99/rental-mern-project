// src/pages/Checkout.jsx
// What this does: Payment and order confirmation page
// Links to: Cart.jsx (via back button), api.js (createOrder, clearCart, getCart),
//           Dashboard.jsx (after successful order)

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Smartphone, Building, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import Button from '../components/Button';
import { createOrder, getCart, clearCart, getApprovedRequests } from '../services/api';

const Checkout = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [approvedRequests, setApprovedRequests] = useState([]);
  const [checkingApproval, setCheckingApproval] = useState(true);
  const [canProceed, setCanProceed] = useState(false);
  const [missingApprovals, setMissingApprovals] = useState([]);
  
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
    easyPaisaNumber: '',
    jazzCashNumber: '',
  });
  const [errors, setErrors] = useState({});

  // Load cart and check approved requests
  useEffect(() => {
    const loadData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }
        
        // Get cart from API
        const cartResponse = await getCart();
        console.log('Cart response:', cartResponse.data);
        
        // Handle different response structures
        let items = [];
        if (cartResponse.data?.data?.items) {
          items = cartResponse.data.data.items;
        } else if (cartResponse.data?.items) {
          items = cartResponse.data.items;
        } else if (Array.isArray(cartResponse.data)) {
          items = cartResponse.data;
        }
        
        if (items && items.length > 0) {
          setCartItems(items);
        } else {
          // Fallback to localStorage if API returns empty
          const localCart = JSON.parse(localStorage.getItem('rentHubCart') || '[]');
          setCartItems(localCart);
        }
        
        // Get approved rental requests
        try {
          const requestsResponse = await getApprovedRequests();
          console.log('Approved requests:', requestsResponse.data);
          
          let approved = [];
          if (requestsResponse.data?.data) {
            approved = requestsResponse.data.data;
          } else if (Array.isArray(requestsResponse.data)) {
            approved = requestsResponse.data;
          } else if (requestsResponse.data?.requests) {
            approved = requestsResponse.data.requests;
          }
          
          setApprovedRequests(approved);
          
          // Check which items have approved requests
          const approvedItemIds = approved.map(req => req.itemId?.toString());
          const missing = items.filter(item => {
            const itemId = item._id || item.itemId;
            return !approvedItemIds.includes(itemId?.toString());
          });
          
          setMissingApprovals(missing);
          setCanProceed(missing.length === 0);
          
        } catch (error) {
          console.error('Error checking approved requests:', error);
          setCanProceed(false);
          setMissingApprovals(items);
        }
        
      } catch (error) {
        console.error('Error loading cart:', error);
        // Fallback to localStorage on error
        const localCart = JSON.parse(localStorage.getItem('rentHubCart') || '[]');
        setCartItems(localCart);
      } finally {
        setLoading(false);
        setCheckingApproval(false);
      }
    };
    
    loadData();
  }, [navigate]);

  // Format price with commas
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PK').format(price);
  };

  // Calculate total price from all cart items
  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * (item.quantity || 1)), 0);
  };

  // Calculate total rental days
  const getTotalDays = () => {
    return cartItems.reduce((total, item) => total + (item.quantity || 1), 0);
  };

  // Validate card payment form
  const validateCardPayment = () => {
    const newErrors = {};
    if (!formData.cardNumber) {
      newErrors.cardNumber = 'Card number is required';
    } else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) {
      newErrors.cardNumber = 'Enter valid 16-digit card number';
    }
    
    if (!formData.cardName) {
      newErrors.cardName = 'Name on card is required';
    }
    
    if (!formData.expiry) {
      newErrors.expiry = 'Expiry date is required';
    } else if (!/^(0[1-9]|1[0-2])\/(2[5-9]|[3-9][0-9])$/.test(formData.expiry)) {
      newErrors.expiry = 'Use format MM/YY';
    }
    
    if (!formData.cvv) {
      newErrors.cvv = 'CVV is required';
    } else if (!/^\d{3,4}$/.test(formData.cvv)) {
      newErrors.cvv = 'Enter valid CVV';
    }
    
    return newErrors;
  };

  // Validate EasyPaisa number
  const validateEasyPaisa = () => {
    const newErrors = {};
    if (!formData.easyPaisaNumber) {
      newErrors.easyPaisaNumber = 'Mobile number is required';
    } else if (!/^03\d{9}$/.test(formData.easyPaisaNumber)) {
      newErrors.easyPaisaNumber = 'Enter valid Pakistani number (03xxxxxxxxx)';
    }
    return newErrors;
  };

  // Validate JazzCash number
  const validateJazzCash = () => {
    const newErrors = {};
    if (!formData.jazzCashNumber) {
      newErrors.jazzCashNumber = 'Mobile number is required';
    } else if (!/^03\d{9}$/.test(formData.jazzCashNumber)) {
      newErrors.jazzCashNumber = 'Enter valid Pakistani number (03xxxxxxxxx)';
    }
    return newErrors;
  };

  // Handle input changes with formatting
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;
    
    if (name === 'cardNumber') {
      formattedValue = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
    }
    if (name === 'expiry') {
      formattedValue = value.replace(/[^0-9]/g, '').replace(/(\d{2})(\d{0,2})/, '$1/$2').slice(0, 5);
    }
    
    setFormData({ ...formData, [name]: formattedValue });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  // Simulate payment processing (DEMO)
  const processPayment = async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, transactionId: 'TXN_' + Date.now() });
      }, 2000);
    });
  };

  // Handle form submission and order creation
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Check if all items have approved requests
    if (!canProceed) {
      alert(`❌ Cannot proceed to payment!\n\nYou need owner approval for these items:\n${missingApprovals.map(item => `- ${item.name}`).join('\n')}\n\nPlease wait for the owner to approve your rental requests.`);
      return;
    }
    
    // Validate based on selected payment method
    let validationErrors = {};
    if (selectedPayment === 'card') {
      validationErrors = validateCardPayment();
    } else if (selectedPayment === 'easypaisa') {
      validationErrors = validateEasyPaisa();
    } else if (selectedPayment === 'jazzcash') {
      validationErrors = validateJazzCash();
    }
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setProcessing(true);
    
    try {
      // Simulate payment processing
      const paymentResult = await processPayment();
      
      if (paymentResult.success) {
        // Prepare order data with all item details
        const orderData = {
          items: cartItems.map(item => ({
            itemId: item._id || item.itemId,
            name: item.name,
            price: item.price,
            quantity: item.quantity || 1,
            category: item.category,
            image: item.image,
            location: item.location || 'N/A',
            owner: item.owner || null
          })),
          totalAmount: getTotalPrice(),
          totalDays: getTotalDays(),
          paymentMethod: selectedPayment,
          paymentStatus: 'completed',
          transactionId: paymentResult.transactionId,
          status: 'confirmed',
          approvedRequestIds: approvedRequests.map(req => req._id) // Track approved requests
        };
        
        const response = await createOrder(orderData);
        console.log('Order response:', response.data);
        
        // Check if order was successful
        const isSuccess = response.data?.success || response.data?.data?.success || response.status === 200;
        
        if (isSuccess) {
          // Clear API cart
          try {
            await clearCart();
          } catch (error) {
            console.error('Error clearing API cart:', error);
          }
          
          // Clear localStorage cart
          localStorage.removeItem('rentHubCart');
          
          // Dispatch events
          window.dispatchEvent(new Event('rentalAdded'));
          window.dispatchEvent(new Event('authChanged'));
          
          // Show success message
          alert(`✅ Payment Successful!\n\nTransaction ID: ${paymentResult.transactionId}\nAmount: Rs. ${formatPrice(getTotalPrice())}\n\nYour order has been placed successfully!\n\nThe item will appear in your "My Rentals" tab.`);
          
          // Redirect to dashboard
          navigate('/dashboard');
        } else {
          throw new Error('Order creation failed');
        }
      }
    } catch (error) {
      console.error('Order error:', error);
      alert('❌ Payment failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  // Loading screen
  if (loading || checkingApproval) {
    return (
      <div className="pt-24 pb-16 bg-slate-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading checkout...</p>
        </div>
      </div>
    );
  }

  // Empty cart screen
  if (cartItems.length === 0) {
    return (
      <div className="pt-24 pb-16 bg-slate-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-20 h-20 text-slate-300 mx-auto mb-4" />
          <p className="text-xl text-slate-500 mb-2">Your cart is empty</p>
          <Button onClick={() => navigate('/browse')}>Browse Items</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header with Back Button */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate('/cart')}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-all duration-300 hover:-translate-x-1"
          >
            <ArrowLeft size={20} />
            Back to Cart
          </button>
          <h1 className="text-3xl font-bold text-slate-900">Checkout</h1>
        </div>

        {/* Approval Status Warning */}
        {!canProceed && (
          <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
            <div className="flex items-start gap-3">
              <Clock className="text-yellow-600 mt-0.5" size={20} />
              <div>
                <h3 className="font-semibold text-yellow-800">Waiting for Owner Approval</h3>
                <p className="text-sm text-yellow-700 mt-1">
                  You can complete payment only after the owner approves your rental request for these items:
                </p>
                <ul className="mt-2 space-y-1">
                  {missingApprovals.map((item, idx) => (
                    <li key={idx} className="text-sm text-yellow-700 flex items-center gap-2">
                      <span>•</span> {item.name}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-yellow-600 mt-2">
                  Check your notifications or the Rental Requests tab for updates.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Payment Form - Left Column */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Payment Method</h2>
              
              {/* Payment Method Selection Buttons */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <button
                  onClick={() => setSelectedPayment('card')}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                    selectedPayment === 'card' 
                      ? 'border-emerald-600 bg-emerald-50' 
                      : 'border-slate-200 hover:border-emerald-600'
                  }`}
                >
                  <CreditCard className={`mx-auto mb-2 ${selectedPayment === 'card' ? 'text-emerald-600' : 'text-slate-400'}`} size={28} />
                  <p className="text-sm font-medium">Card Payment</p>
                </button>
                
                <button
                  onClick={() => setSelectedPayment('easypaisa')}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                    selectedPayment === 'easypaisa' 
                      ? 'border-emerald-600 bg-emerald-50' 
                      : 'border-slate-200 hover:border-emerald-600'
                  }`}
                >
                  <Smartphone className={`mx-auto mb-2 ${selectedPayment === 'easypaisa' ? 'text-emerald-600' : 'text-slate-400'}`} size={28} />
                  <p className="text-sm font-medium">EasyPaisa</p>
                </button>
                
                <button
                  onClick={() => setSelectedPayment('jazzcash')}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                    selectedPayment === 'jazzcash' 
                      ? 'border-emerald-600 bg-emerald-50' 
                      : 'border-slate-200 hover:border-emerald-600'
                  }`}
                >
                  <Building className={`mx-auto mb-2 ${selectedPayment === 'jazzcash' ? 'text-emerald-600' : 'text-slate-400'}`} size={28} />
                  <p className="text-sm font-medium">JazzCash</p>
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                
                {/* Card Payment Form */}
                {selectedPayment === 'card' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Card Number</label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        placeholder="1234 5678 9012 3456"
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                      {errors.cardNumber && <p className="mt-1 text-xs text-red-500">{errors.cardNumber}</p>}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Cardholder Name</label>
                      <input
                        type="text"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleInputChange}
                        placeholder="JOHN DOE"
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                      {errors.cardName && <p className="mt-1 text-xs text-red-500">{errors.cardName}</p>}
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Expiry Date</label>
                        <input
                          type="text"
                          name="expiry"
                          value={formData.expiry}
                          onChange={handleInputChange}
                          placeholder="MM/YY"
                          className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        />
                        {errors.expiry && <p className="mt-1 text-xs text-red-500">{errors.expiry}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">CVV</label>
                        <input
                          type="password"
                          name="cvv"
                          value={formData.cvv}
                          onChange={handleInputChange}
                          placeholder="123"
                          maxLength="4"
                          className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        />
                        {errors.cvv && <p className="mt-1 text-xs text-red-500">{errors.cvv}</p>}
                      </div>
                    </div>
                  </div>
                )}

                {/* EasyPaisa Form */}
                {selectedPayment === 'easypaisa' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">EasyPaisa Mobile Number</label>
                      <input
                        type="tel"
                        name="easyPaisaNumber"
                        value={formData.easyPaisaNumber}
                        onChange={handleInputChange}
                        placeholder="03xxxxxxxxx"
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                      {errors.easyPaisaNumber && <p className="mt-1 text-xs text-red-500">{errors.easyPaisaNumber}</p>}
                      <p className="mt-2 text-xs text-slate-500">You will receive a payment request on this number</p>
                    </div>
                  </div>
                )}

                {/* JazzCash Form */}
                {selectedPayment === 'jazzcash' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">JazzCash Mobile Number</label>
                      <input
                        type="tel"
                        name="jazzCashNumber"
                        value={formData.jazzCashNumber}
                        onChange={handleInputChange}
                        placeholder="03xxxxxxxxx"
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                      {errors.jazzCashNumber && <p className="mt-1 text-xs text-red-500">{errors.jazzCashNumber}</p>}
                      <p className="mt-2 text-xs text-slate-500">You will receive a payment request on this number</p>
                    </div>
                  </div>
                )}

                {/* Submit Button - Disabled if no approved requests */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full mt-6"
                  loading={processing}
                  disabled={processing || !canProceed}
                >
                  {!canProceed 
                    ? 'Waiting for Owner Approval...' 
                    : processing 
                      ? 'Processing Payment...' 
                      : `Pay Rs. ${formatPrice(getTotalPrice())}`}
                </Button>
              </form>
            </div>
          </div>

          {/* Order Summary - Right Column */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-md p-6 sticky top-24">
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Order Summary</h3>
              
              {/* Items List with approval status */}
              <div className="space-y-3 max-h-80 overflow-y-auto mb-4">
                {cartItems.map((item, idx) => {
                  const itemId = item._id || item.itemId;
                  const isApproved = approvedRequests.some(req => req.itemId?.toString() === itemId?.toString());
                  
                  return (
                    <div key={idx} className="flex gap-3 pb-3 border-b border-slate-100">
                      <img 
                        src={item.image || 'https://picsum.photos/id/1015/600/400'} 
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-slate-900 text-sm">{item.name}</p>
                        <p className="text-xs text-slate-500">{item.quantity || 1} day(s)</p>
                        <p className="text-xs text-slate-500">{item.location || 'N/A'}</p>
                        <div className="flex justify-between items-center mt-1">
                          <p className="text-sm font-semibold text-emerald-600">Rs. {formatPrice(item.price * (item.quantity || 1))}</p>
                          {isApproved ? (
                            <span className="text-xs text-green-600 flex items-center gap-1">
                              <CheckCircle size={12} /> Approved
                            </span>
                          ) : (
                            <span className="text-xs text-yellow-600 flex items-center gap-1">
                              <Clock size={12} /> Pending
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              
              {/* Totals */}
              <div className="space-y-2 pt-3 border-t border-slate-200">
                <div className="flex justify-between text-slate-600">
                  <span>Total Days:</span>
                  <span>{getTotalDays()} days</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Items:</span>
                  <span>{cartItems.length}</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-slate-900 pt-2">
                  <span>Total:</span>
                  <span className="text-emerald-600">Rs. {formatPrice(getTotalPrice())}</span>
                </div>
              </div>
              
              {/* Demo Note */}
              <div className="mt-4 flex items-start gap-2 text-xs text-slate-500 bg-yellow-50 p-3 rounded-xl">
                <AlertCircle size={14} className="text-yellow-600 mt-0.5 flex-shrink-0" />
                <p>Demo payment mode. No real charges will be applied.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;