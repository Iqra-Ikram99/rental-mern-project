// src/components/AddItemForm.jsx
// What this does: Popup form for users to list their items for rent
// Links to: AddItems.jsx (parent page), api.js (createItem), Browse.jsx (redirect after adding)

import React, { useState, useEffect } from 'react';
import { X, Upload, MapPin, Tag, Package, Calendar } from 'lucide-react';
import Button from './Button';

const AddItemForm = ({ isOpen, onClose, onSubmit, userLocation }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Electronics',
    price: '',
    location: userLocation || 'Karachi, Pakistan',
    city: '', // NEW: added city field
    description: '',
    condition: 'Excellent',
    images: [],
    availableFrom: new Date().toISOString().split('T')[0],
    availableTo: '',
    deposit: '',
    brand: '',
    model: ''
  });

  const [errors, setErrors] = useState({});

  // Categories matching the Browse page filters
  const categories = [
    'Vehicles', 'Property', 'Electronics', 'Furniture',
    'Tools & Equipment', 'Clothing', 'Sports Equipment', 
    'Books', 'Music Equipment', 'Other'
  ];

  const conditions = ['Excellent', 'Good', 'Fair', 'Like New', 'Needs Repair'];

  // Cities list for dropdown
  const cities = [
    "Karachi", "Lahore", "Islamabad", "Rawalpindi", 
    "Peshawar", "Quetta", "Multan", "Faisalabad", "Gujranwala", "Sialkot", "Hyderabad"
  ];

  // Clean up image URLs when component unmounts (prevents memory leaks)
  useEffect(() => {
    return () => {
      // Revoke all object URLs to free memory
      formData.images.forEach(image => {
        if (image.startsWith('blob:')) {
          URL.revokeObjectURL(image);
        }
      });
    };

  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const imageUrls = files.map(file => URL.createObjectURL(file));
    setFormData(prev => ({ 
      ...prev, 
      images: [...prev.images, ...imageUrls].slice(0, 5) // Max 5 images
    }));
  };

  const removeImage = (index) => {
    // Revoke URL to prevent memory leak
    const imageToRemove = formData.images[index];
    if (imageToRemove && imageToRemove.startsWith('blob:')) {
      URL.revokeObjectURL(imageToRemove);
    }
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Name validation
    if (!formData.name.trim()) newErrors.name = 'Item name is required';
    if (formData.name.length > 100) newErrors.name = 'Item name too long (max 100 characters)';
    
    // Price validation
    if (!formData.price) newErrors.price = 'Price is required';
    if (formData.price <= 0) newErrors.price = 'Price must be greater than 0';
    if (formData.price > 1000000) newErrors.price = 'Price seems too high (max 1,000,000)';
    
    // Description validation
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (formData.description.length < 10) newErrors.description = 'Please provide more details (min 10 characters)';
    
    // Images validation
    if (formData.images.length === 0) newErrors.images = 'At least one image is required';
    
    // City validation - NEW
    if (!formData.city) newErrors.city = 'Please select a city';
    
    // Date validation
    if (formData.availableTo && new Date(formData.availableTo) < new Date(formData.availableFrom)) {
      newErrors.availableTo = 'End date must be after start date';
    }
    
    // Deposit validation (optional but if provided must be positive)
    if (formData.deposit && formData.deposit < 0) {
      newErrors.deposit = 'Deposit cannot be negative';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!isLoggedIn) {
      alert('Please login first to list an item');
      onClose();
      return;
    }
    
    if (validateForm()) {
      const newItem = {
        // For sample/local use - backend will generate real ID
        id: Date.now(),
        name: formData.name,
        category: formData.category,
        price: parseFloat(formData.price),
        location: formData.location,
        city: formData.city, // NEW: added city field
        description: formData.description,
        condition: formData.condition,
        images: formData.images,
        availableFrom: formData.availableFrom,
        availableTo: formData.availableTo || null,
        deposit: formData.deposit ? parseFloat(formData.deposit) : null,
        brand: formData.brand || null,
        model: formData.model || null,
        status: 'available',
        createdAt: new Date().toISOString()
      };
      
      onSubmit(newItem); // Pass to parent component (AddItems.jsx)
      onClose(); // Close the modal
      
      // Reset form after submission
      setFormData({
        name: '',
        category: 'Electronics',
        price: '',
        location: userLocation || 'Karachi, Pakistan',
        city: '', // NEW: reset city
        description: '',
        condition: 'Excellent',
        images: [],
        availableFrom: new Date().toISOString().split('T')[0],
        availableTo: '',
        deposit: '',
        brand: '',
        model: ''
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">List Your Item for Rent</h2>
            <p className="text-gray-500 mt-1">Provide details about your item to start earning</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          
          {/* Basic Information Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Package size={20} className="text-green-600" /> Basic Information
            </h3>
            
            {/* Item Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Item Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-2 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent`}
                placeholder="e.g., Canon EOS R6 Camera"
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            {/* Category and Brand */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category <span className="text-red-500">*</span>
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Brand/Model
                </label>
                <input
                  type="text"
                  name="brand"
                  value={formData.brand}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500"
                  placeholder="e.g., Canon, Sony, Apple"
                />
              </div>
            </div>

            {/* Condition and Price */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Condition <span className="text-red-500">*</span>
                </label>
                <select
                  name="condition"
                  value={formData.condition}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500"
                >
                  {conditions.map(cond => (
                    <option key={cond} value={cond}>{cond}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price per day (Rs.) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border ${errors.price ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-green-500`}
                  placeholder="e.g., 1500"
                />
                {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price}</p>}
              </div>
            </div>

            {/* Deposit and Location */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Security Deposit (Rs.)
                </label>
                <input
                  type="number"
                  name="deposit"
                  value={formData.deposit}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500"
                  placeholder="Optional security deposit"
                />
                {errors.deposit && <p className="text-red-500 text-sm mt-1">{errors.deposit}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Location <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <MapPin size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500"
                    placeholder="Karachi, Pakistan"
                  />
                </div>
              </div>
            </div>

            {/* NEW: City Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                City <span className="text-red-500">*</span>
              </label>
              <select
                name="city"
                value={formData.city}
                onChange={handleChange}
                className={`w-full px-4 py-2 border ${errors.city ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-green-500`}
              >
                <option value="">Select City</option>
                {cities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
              {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
            </div>
          </div>

          {/* Availability Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Calendar size={20} className="text-green-600" /> Availability
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Available From
                </label>
                <input
                  type="date"
                  name="availableFrom"
                  value={formData.availableFrom}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Available To (Optional)
                </label>
                <input
                  type="date"
                  name="availableTo"
                  value={formData.availableTo}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500"
                />
                {errors.availableTo && <p className="text-red-500 text-sm mt-1">{errors.availableTo}</p>}
              </div>
            </div>
          </div>

          {/* Description Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Description</h3>
            <div>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                className={`w-full px-4 py-2 border ${errors.description ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:ring-2 focus:ring-green-500`}
                placeholder="Describe your item in detail. Include features, condition, usage instructions, and any terms..."
              />
              {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
            </div>
          </div>

          {/* Images Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Upload size={20} className="text-green-600" /> Photos <span className="text-red-500">*</span>
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {formData.images.map((image, index) => (
                <div key={index} className="relative group">
                  <img src={image} alt={`Item ${index + 1}`} className="w-full h-32 object-cover rounded-xl" />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
              
              {formData.images.length < 5 && (
                <label className="border-2 border-dashed border-gray-300 rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer hover:border-green-500 transition h-32">
                  <Upload size={24} className="text-gray-400 mb-2" />
                  <span className="text-sm text-gray-500">Upload Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>
            {errors.images && <p className="text-red-500 text-sm">{errors.images}</p>}
            <p className="text-xs text-gray-400">Upload up to 5 photos (JPG, PNG)</p>
          </div>

          {/* Submit Buttons */}
          <div className="sticky bottom-0 bg-white border-t border-gray-200 pt-6 flex gap-3">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              <Tag size={18} className="inline mr-1" /> List Item for Rent
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddItemForm;