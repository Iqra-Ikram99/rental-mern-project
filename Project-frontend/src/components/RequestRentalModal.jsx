import { useState } from 'react';
import { X, Calendar, MessageSquare, AlertCircle } from 'lucide-react';
import Button from './Button';
import { createRentalRequest } from '../services/api';

const RequestRentalModal = ({ item, onClose, onSuccess, currentUser }) => {
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Safely get user info with fallbacks
  const userName = currentUser?.fullName || currentUser?.name || 'User';
  const userEmail = currentUser?.email || '';
  const userPhone = currentUser?.phone || '';
  const userId = currentUser?.id || currentUser?._id;

  // Calculate number of days between start and end dates (inclusive)
  const calculateDays = () => {
    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      // Add 1 to include both start and end day
      return diffDays + 1;
    }
    return 0;
  };

  const totalDays = calculateDays();
  const itemPrice = item?.price || 0;
  const totalAmount = totalDays * itemPrice;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required';
    }
    
    if (!formData.endDate) {
      newErrors.endDate = 'End date is required';
    }
    
    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (start < today) {
        newErrors.startDate = 'Start date cannot be in the past';
      }
      
      if (end < start) {
        newErrors.endDate = 'End date must be after start date';
      }
      
      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays > 90) {
        newErrors.endDate = 'Rental period cannot exceed 90 days';
      }
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Get item ID (handles both _id and id)
    const itemId = item?._id || item?.id;
    if (!itemId) {
      alert('Cannot send request: Item ID is missing');
      console.error('Item missing ID:', item);
      return;
    }
    
    // Get owner ID
    const ownerId = item?.owner || item?.ownerId;
    if (!ownerId) {
      alert('Cannot send request: Item owner information is missing');
      console.error('Item missing owner:', item);
      return;
    }
    
    // Check if user is trying to rent their own item
    if (userId && ownerId.toString() === userId.toString()) {
      alert('You cannot request to rent your own item');
      onClose();
      return;
    }
    
    setLoading(true);
    
    try {
      const requestData = {
        itemId: itemId,
        itemName: item.name,
        itemOwner: ownerId,
        renterId: userId,  // ✅ Added renterId for notifications
        renterName: userName,
        renterEmail: userEmail,
        renterPhone: userPhone,
        startDate: formData.startDate,
        endDate: formData.endDate,
        totalDays: totalDays,
        totalAmount: totalAmount,
        message: formData.message || ''
      };
      
      console.log('Sending request data:', requestData);
      
      const response = await createRentalRequest(requestData);
      
      console.log('Request response:', response);
      
      // ✅ Dispatch event to refresh notifications for owner
      window.dispatchEvent(new Event('notificationChanged'));
      
      alert(`✅ Request sent successfully!\n\nItem: ${item.name}\nDuration: ${totalDays} days\nTotal: Rs. ${totalAmount.toLocaleString()}\n\nThe owner will review your request and contact you soon.`);
      
      if (onSuccess) onSuccess();
      onClose();
    } catch (error) {
      console.error('Error sending request:', error);
      const errorMessage = error.response?.data?.message || 'Failed to send request. Please try again.';
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white dark:bg-slate-800 rounded-3xl max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Request to Rent</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors"
          >
            <X size={24} className="text-slate-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          
          {/* Item Info Card */}
          <div className="bg-slate-50 dark:bg-slate-700 rounded-xl p-4">
            <div className="flex gap-3">
              <img 
                src={item.image} 
                alt={item.name}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">{item.name}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Rs. {(item.price || 0).toLocaleString()}/day</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{item.location || 'Location not specified'}</p>
              </div>
            </div>
          </div>

          {/* Date Selection */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              <Calendar size={16} className="inline mr-1" /> Rental Period
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:bg-slate-900"
                />
                {errors.startDate && <p className="mt-1 text-xs text-red-500">{errors.startDate}</p>}
              </div>
              <div>
                <input
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:bg-slate-900"
                />
                {errors.endDate && <p className="mt-1 text-xs text-red-500">{errors.endDate}</p>}
              </div>
            </div>
          </div>

          {/* Message to Owner */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              <MessageSquare size={16} className="inline mr-1" /> Message to Owner (Optional)
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="3"
              placeholder="Tell the owner about your rental needs..."
              className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:bg-slate-900 resize-none"
            />
          </div>

          {/* Price Summary */}
          {totalDays > 0 && totalAmount > 0 && (
            <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-400">Daily Rate:</span>
                <span className="font-medium">Rs. {(item.price || 0).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-400">Total Days:</span>
                <span className="font-medium">{totalDays} days</span>
              </div>
              <div className="border-t border-emerald-200 dark:border-emerald-800 pt-2 mt-2">
                <div className="flex justify-between font-bold">
                  <span>Total Amount:</span>
                  <span className="text-emerald-700 dark:text-emerald-400">Rs. {totalAmount.toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}

          {/* Safety Note */}
          <div className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400 bg-yellow-50 dark:bg-yellow-950/30 p-3 rounded-xl">
            <AlertCircle size={14} className="text-yellow-600 dark:text-yellow-500 mt-0.5" />
            <p>The owner will review your request. You'll be notified once they respond.</p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              className="flex-1"
              loading={loading}
              disabled={loading}
            >
              Send Request
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RequestRentalModal;