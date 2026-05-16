import React, { useState, useEffect } from 'react';
import { X, MapPin, Calendar, Shield, Phone, AlertCircle, Clock, CheckCircle } from 'lucide-react';
import Button from './Button';
import Heading from './Heading';
import RequestRentalModal from './RequestRentalModal';
import { getSentRequests } from '../services/api';

const ItemDetailsModal = ({ item, onClose }) => {
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [existingRequest, setExistingRequest] = useState(null);
  
  const currentUser = JSON.parse(localStorage.getItem('user') || '{}');

  // Check if user already has a request for this item
  useEffect(() => {
    const checkExistingRequest = async () => {
      const token = localStorage.getItem('token');
      const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
      
      if (!token || !isLoggedIn) return;
      
      try {
        const response = await getSentRequests();
        let requests = [];
        if (response.data?.data) {
          requests = response.data.data;
        } else if (Array.isArray(response.data)) {
          requests = response.data;
        }
        
        const itemId = item._id || item.id;
        const existing = requests.find(req => req.itemId === itemId);
        
        if (existing) {
          setExistingRequest(existing);
        }
      } catch (error) {
        console.error('Error checking existing request:', error);
      }
    };
    
    checkExistingRequest();
  }, [item]);

  // Don't render if no item data
  if (!item) return null;

  // Format price with commas
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PK').format(price);
  };

  // Get color for condition badge
  const getConditionColor = (condition) => {
    switch(condition?.toLowerCase()) {
      case 'excellent':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'very good':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'good':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'fair':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
      case 'poor':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  // Get status badge for existing request
  const getRequestStatusBadge = () => {
    if (!existingRequest) return null;
    
    switch(existingRequest.status) {
      case 'pending':
        return (
          <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-950/30 rounded-xl flex items-center gap-2">
            <Clock size={16} className="text-yellow-600" />
            <span className="text-sm text-yellow-700 dark:text-yellow-400">
              Your rental request is pending. Waiting for owner approval.
            </span>
          </div>
        );
      case 'approved':
        return (
          <div className="mt-4 p-3 bg-green-50 dark:bg-green-950/30 rounded-xl flex items-center gap-2">
            <CheckCircle size={16} className="text-green-600" />
            <span className="text-sm text-green-700 dark:text-green-400">
              ✅ Your request has been approved! You can now proceed to checkout.
            </span>
          </div>
        );
      case 'rejected':
        return (
          <div className="mt-4 p-3 bg-red-50 dark:bg-red-950/30 rounded-xl flex items-center gap-2">
            <AlertCircle size={16} className="text-red-600" />
            <span className="text-sm text-red-700 dark:text-red-400">
              Your rental request was rejected by the owner.
            </span>
          </div>
        );
      default:
        return null;
    }
  };

  // Handle "Request to Rent" button click
  const handleRequestRent = () => {
    const token = localStorage.getItem('token');
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    if (!token || !isLoggedIn) {
      alert('Please login first to request rental');
      return;
    }
    
    // If already has a pending/approved request, don't allow new request
    if (existingRequest && (existingRequest.status === 'pending' || existingRequest.status === 'approved')) {
      alert(`You already have a ${existingRequest.status} request for this item. Please wait for owner response.`);
      return;
    }
    
    const isSampleItem = item.owner && typeof item.owner === 'string' && item.owner.startsWith('sample');
    const userId = currentUser.id || currentUser._id;
    const itemOwnerId = item.owner || item.ownerId;
    
    if (!isSampleItem && userId && itemOwnerId) {
      if (itemOwnerId.toString() === userId.toString()) {
        alert('You cannot request to rent your own item');
        return;
      }
    }
    
    console.log('Opening request modal for item:', item);
    setShowRequestModal(true);
  };

  return (
    <>
      {/* Modal Overlay */}
      <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={onClose}>
        
        {/* Modal Content */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
          
          {/* Sticky Header */}
          <div className="sticky top-0 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 p-6 flex justify-between items-center">
            <Heading level={2} className="mb-0">Item Details</Heading>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-full transition-colors"
            >
              <X size={24} className="text-gray-800 dark:text-slate-300" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6">
            <div className="grid md:grid-cols-2 gap-8">
              
              {/* Left Column - Image */}
              <div>
                <div className="bg-gray-100 dark:bg-slate-700 rounded-2xl overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-auto object-cover"
                  />
                </div>
                
                {/* Condition Badge */}
                <div className="mt-4">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getConditionColor(item.condition)}`}>
                    Condition: {item.condition || 'Not specified'}
                  </span>
                </div>
              </div>

              {/* Right Column - Details */}
              <div className="space-y-6">
                
                {/* Title and Price */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{item.name}</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">Rs. {formatPrice(item.price)}</span>
                    <span className="text-gray-500 dark:text-slate-400">per day</span>
                  </div>
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 text-gray-600 dark:text-slate-300">
                    <MapPin size={20} className="text-emerald-600" />
                    <div>
                      <p className="text-sm text-gray-400 dark:text-slate-400">Location</p>
                      <p className="font-medium">{item.location || 'Not specified'}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 text-gray-600 dark:text-slate-300">
                    <Calendar size={20} className="text-emerald-600" />
                    <div>
                      <p className="text-sm text-gray-400 dark:text-slate-400">Category</p>
                      <p className="font-medium">{item.category}</p>
                    </div>
                  </div>

                  {item.securityDeposit && (
                    <div className="flex items-center gap-3 text-gray-600 dark:text-slate-300">
                      <Shield size={20} className="text-emerald-600" />
                      <div>
                        <p className="text-sm text-gray-400 dark:text-slate-400">Security Deposit</p>
                        <p className="font-medium">Rs. {formatPrice(item.securityDeposit)}</p>
                      </div>
                    </div>
                  )}

                  {item.availableFrom && (
                    <div className="flex items-center gap-3 text-gray-600 dark:text-slate-300">
                      <Calendar size={20} className="text-emerald-600" />
                      <div>
                        <p className="text-sm text-gray-400 dark:text-slate-400">Available</p>
                        <p className="font-medium text-sm">
                          {new Date(item.availableFrom).toLocaleDateString()}
                          {item.availableTo && ` - ${new Date(item.availableTo).toLocaleDateString()}`}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Description */}
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Description</h4>
                  <p className="text-gray-600 dark:text-slate-300 leading-relaxed">
                    {item.description || "No description provided."}
                  </p>
                </div>

                {/* Contact Information Box */}
                <div className="bg-gray-50 dark:bg-slate-700 rounded-2xl p-5 space-y-3">
                  <h4 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                    <Phone size={18} />
                    Contact Information
                  </h4>
                  
                  {item.contactPhone && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-slate-300">Phone:</span>
                      <a 
                        href={`tel:${item.contactPhone}`}
                        className="text-emerald-600 dark:text-emerald-400 font-medium hover:underline"
                      >
                        {item.contactPhone}
                      </a>
                    </div>
                  )}
                  
                  {item.contactEmail && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 dark:text-slate-300">Email:</span>
                      <a 
                        href={`mailto:${item.contactEmail}`}
                        className="text-emerald-600 dark:text-emerald-400 font-medium hover:underline"
                      >
                        {item.contactEmail}
                      </a>
                    </div>
                  )}

                  {!item.contactPhone && !item.contactEmail && (
                    <p className="text-gray-400 dark:text-slate-400 text-sm">Contact information not available</p>
                  )}
                </div>

                {/* Request Status Badge (if user already requested) */}
                {getRequestStatusBadge()}

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4">
                  
                  <Button 
                    variant="primary" 
                    size="lg" 
                    className="flex-1"
                    onClick={() => {
                      if (item.contactPhone) {
                        window.location.href = `tel:${item.contactPhone}`;
                      } else {
                        alert("Contact number not available");
                      }
                    }}
                  >
                    Contact Owner
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="flex-1"
                    onClick={handleRequestRent}
                    disabled={existingRequest && (existingRequest.status === 'pending' || existingRequest.status === 'approved')}
                  >
                    {existingRequest?.status === 'pending' ? 'Request Pending' :
                     existingRequest?.status === 'approved' ? 'Request Approved' :
                     existingRequest?.status === 'rejected' ? 'Request Rejected' :
                     'Request to Rent'}
                  </Button>
                </div>

                {/* Safety Warning */}
                <div className="flex items-start gap-2 text-sm text-gray-600 dark:text-slate-400 bg-yellow-50 dark:bg-yellow-950/30 p-3 rounded-xl">
                  <AlertCircle size={16} className="text-yellow-600 dark:text-yellow-500 mt-0.5" />
                  <p>Please verify item details and condition before renting. Always meet in safe public places.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Rental Request Modal */}
      {showRequestModal && (
        <RequestRentalModal
          item={item}
          onClose={() => setShowRequestModal(false)}
          onSuccess={() => {
            setShowRequestModal(false);
            onClose();
            // Refresh to show pending status
            window.location.reload();
          }}
          currentUser={currentUser}
        />
      )}
    </>
  );
};

export default ItemDetailsModal;