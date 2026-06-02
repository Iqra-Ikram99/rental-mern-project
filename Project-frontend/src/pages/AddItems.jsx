// src/pages/AddItem.jsx
// What this does: Page where users add new items for rent
// Links to: api.js (createItem), Browse.jsx (redirect after adding),
//           Login.jsx (if user not logged in), AddItemForm.jsx (alternative modal)

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload, X } from 'lucide-react';

import Heading from '../components/Heading';
import Button from '../components/Button';
import { createItem } from '../services/api';

const AddItem = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    location: '',
    city: '', // NEW: added city field
    description: '',
    condition: 'Excellent',
    availableFrom: '',
    availableTo: '',
    securityDeposit: '',
    contactPhone: '',
    contactEmail: '',
  });

  const categories = [
    "Vehicles",
    "Property", 
    "Electronics",
    "Furniture",
    "Tools & Equipment",
    "Clothing",
    "Sports Equipment",
    "Books",
    "Music Equipment",
    "Other"
  ];

  const conditions = ["Excellent", "Very Good", "Good", "Fair", "Poor"];

  // Cities list for dropdown
  const cities = [
    "Karachi", "Lahore", "Islamabad", "Rawalpindi", 
    "Peshawar", "Quetta", "Multan", "Faisalabad", "Gujranwala", "Sialkot", "Hyderabad"
  ];

  // Check if user is logged in before showing page
  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!isLoggedIn) {
      alert('Please login first to list an item');
      navigate('/login');
      return;
    }
    setIsVisible(true);
  }, [navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please upload an image file (JPG, PNG, JPEG)');
        return;
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImagePreview(null);
  };

  // Extract city from location string (e.g., "Karachi, Pakistan" -> "Karachi")
  const extractCity = (locationString) => {
    if (!locationString) return '';
    const parts = locationString.split(',');
    return parts[0].trim();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.name || !formData.category || !formData.price || !formData.location || !formData.contactPhone) {
      alert('Please fill all required fields (Name, Category, Price, Location, Phone)');
      return;
    }

    // Validate image - uncommented and fixed
    if (!imagePreview) {
      alert('Please upload an image of your item');
      return;
    }
    
    // Validate price is positive
    if (parseFloat(formData.price) <= 0) {
      alert('Price must be greater than 0');
      return;
    }

    // NEW: Auto-fill city from location if not manually set
    let cityValue = formData.city;
    if (!cityValue && formData.location) {
      cityValue = extractCity(formData.location);
    }

    setIsSubmitting(true);

    try {
      // Prepare data for API - match what backend expects
      const itemData = {
        name: formData.name,
        category: formData.category,
        price: parseFloat(formData.price),
        location: formData.location,
        city: cityValue, // NEW: added city field
        description: formData.description || "No description provided.",
        condition: formData.condition,
        availableFrom: formData.availableFrom || null,
        availableTo: formData.availableTo || null,
        securityDeposit: formData.securityDeposit ? parseFloat(formData.securityDeposit) : null,
        contactPhone: formData.contactPhone,
        contactEmail: formData.contactEmail || null,
        image: imagePreview, // Base64 image string
      };
      
      await createItem(itemData);
      
      alert('Item added successfully! 🎉');
      navigate('/browse');
    } catch (error) {
      console.error('Error adding item:', error);
      alert(error.response?.data?.message || 'Failed to add item. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-24 pb-16 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 min-h-screen transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Back Button */}
        <button
          onClick={() => navigate('/browse')}
          className={`flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-6 transition-all duration-300 hover:-translate-x-1 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}
        >
          <ArrowLeft size={20} />
          Back to Browse
        </button>

        {/* Form Container */}
        <div 
          className={`bg-white dark:bg-slate-800 rounded-3xl shadow-sm overflow-hidden transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="p-8 border-b border-slate-200 dark:border-slate-700">
            <Heading level={1}>List New Item for Rent</Heading>
            <p className="text-slate-600 dark:text-slate-400 mt-2">Provide detailed information about your item to attract more renters</p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-8">
            
            {/* Image Upload Section */}
            <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                Item Image <span className="text-red-500">*</span>
              </label>
              {!imagePreview ? (
                <label className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-2xl p-8 text-center hover:border-blue-500 dark:hover:border-blue-400 transition-all duration-300 cursor-pointer hover:scale-[1.02] block">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <Upload className="mx-auto h-12 w-12 text-slate-400 dark:text-slate-500 mb-3" />
                  <p className="text-slate-600 dark:text-slate-400 mb-1">Click to upload an image</p>
                  <p className="text-slate-400 dark:text-slate-500 text-sm">PNG, JPG, JPEG up to 5MB</p>
                </label>
              ) : (
                <div className="relative group">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-64 object-cover rounded-2xl"
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-all duration-300"
                  >
                    <X size={20} />
                  </button>
                </div>
              )}
            </div>

            {/* Basic Information - two columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Item Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-5 py-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 text-slate-900 dark:text-white bg-white dark:bg-slate-900"
                  placeholder="e.g., Sony Camera A7III"
                  required
                />
              </div>

              <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Category <span className="text-red-500">*</span>
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-5 py-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 text-slate-900 dark:text-white bg-white dark:bg-slate-900"
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Price and Location */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Price per day (Rs) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="w-full px-5 py-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 text-slate-900 dark:text-white bg-white dark:bg-slate-900"
                  placeholder="500"
                  min="1"
                  step="1"
                  required
                />
              </div>

              <div className="animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Full Location <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="w-full px-5 py-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 text-slate-900 dark:text-white bg-white dark:bg-slate-900"
                  placeholder="Karachi, Pakistan"
                  required
                />
                <p className="text-xs text-slate-400 mt-1">City will be auto-detected for filtering</p>
              </div>
            </div>

            {/* NEW: City Selection */}
            <div className="animate-fade-in-up" style={{ animationDelay: '0.55s' }}>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                City <span className="text-red-500">*</span>
              </label>
              <select
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                className="w-full px-5 py-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 text-slate-900 dark:text-white bg-white dark:bg-slate-900"
                required
              >
                <option value="">Select City</option>
                {cities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
              <p className="text-xs text-slate-400 mt-1">Select the city where your item is located</p>
            </div>

            {/* Condition and Security Deposit */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Condition <span className="text-red-500">*</span>
                </label>
                <select
                  name="condition"
                  value={formData.condition}
                  onChange={handleInputChange}
                  className="w-full px-5 py-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 text-slate-900 dark:text-white bg-white dark:bg-slate-900"
                >
                  {conditions.map(cond => (
                    <option key={cond} value={cond}>{cond}</option>
                  ))}
                </select>
              </div>

              <div className="animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Security Deposit (Rs)
                </label>
                <input
                  type="number"
                  name="securityDeposit"
                  value={formData.securityDeposit}
                  onChange={handleInputChange}
                  className="w-full px-5 py-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 text-slate-900 dark:text-white bg-white dark:bg-slate-900"
                  placeholder="Optional"
                  min="0"
                  step="1"
                />
              </div>
            </div>

            {/* Availability Dates */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Available From
                </label>
                <input
                  type="date"
                  name="availableFrom"
                  value={formData.availableFrom}
                  onChange={handleInputChange}
                  className="w-full px-5 py-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 text-slate-900 dark:text-white bg-white dark:bg-slate-900"
                />
              </div>

              <div className="animate-fade-in-up" style={{ animationDelay: '0.9s' }}>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Available To
                </label>
                <input
                  type="date"
                  name="availableTo"
                  value={formData.availableTo}
                  onChange={handleInputChange}
                  className="w-full px-5 py-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 text-slate-900 dark:text-white bg-white dark:bg-slate-900"
                />
              </div>
            </div>

            {/* Description */}
            <div className="animate-fade-in-up" style={{ animationDelay: '1s' }}>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows="4"
                className="w-full px-5 py-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 text-slate-900 dark:text-white bg-white dark:bg-slate-900"
                placeholder="Describe your item in detail - features, specifications, usage history, etc."
              />
            </div>

            {/* Contact Information Section */}
            <div className="bg-slate-50 dark:bg-slate-700 p-6 rounded-2xl animate-fade-in-up" style={{ animationDelay: '1.1s' }}>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Contact Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="contactPhone"
                    value={formData.contactPhone}
                    onChange={handleInputChange}
                    className="w-full px-5 py-3 border border-slate-200 dark:border-slate-600 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 text-slate-900 dark:text-white bg-white dark:bg-slate-800"
                    placeholder="+92 XXX XXXXXXX"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="contactEmail"
                    value={formData.contactEmail}
                    onChange={handleInputChange}
                    className="w-full px-5 py-3 border border-slate-200 dark:border-slate-600 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 text-slate-900 dark:text-white bg-white dark:bg-slate-800"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-4 pt-4 animate-fade-in-up" style={{ animationDelay: '1.2s' }}>
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="flex-1"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Adding Item...' : 'Add Item to Marketplace'}
              </Button>
              
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="flex-1"
                onClick={() => navigate('/browse')}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>

      {/* CSS Animations - fixed to work in regular React */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default AddItem;