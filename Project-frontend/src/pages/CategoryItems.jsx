// src/pages/CategoryItems.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { X, MapPin, Calendar, Shield, Phone, Mail, AlertCircle } from 'lucide-react';
import Button from '../components/Button';
import Heading from '../components/Heading';

import Honda from '../assets/Honda.png';
import Macbook from '../assets/Macbook.png';
import Chair from '../assets/Chair.png';
import Drill from '../assets/Drill.png';
import Alto from '../assets/alto.png';
import Camera from '../assets/camera.png';      

const CategoryItems = () => {
  const navigate = useNavigate();
  const { category } = useParams();
  const [selectedItem, setSelectedItem] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  // Animation on mount
  useEffect(() => {
    setIsVisible(true);
  }, []);

  const addToCart = (item) => {
    const cart = JSON.parse(localStorage.getItem('rentHubCart') || '[]');
    if (!cart.some((cartItem) => cartItem.id === item.id)) {
      cart.push(item);
      localStorage.setItem('rentHubCart', JSON.stringify(cart));
    }
  };

  const handleContactOwner = (item) => {
    addToCart(item);
    localStorage.setItem('selectedCartItem', JSON.stringify(item));
    navigate('/contact', { state: { item } });
  };

  const defaultItems = [
    { id: 1, name: 'Honda City', category: 'Vehicles', price: 5500, location: 'Karachi, Pakistan', image: Honda, description: 'A reliable commuter car for city travel.', condition: 'Good', contactPhone: '+92 300 1234567', contactEmail: 'honda@example.com' },
    { id: 2, name: 'MacBook Pro', category: 'Electronics', price: 3000, location: 'Lahore, Pakistan', image: Macbook, description: 'High-performance laptop for professionals.', condition: 'Excellent', contactPhone: '+92 321 7654321', contactEmail: 'macbook@example.com' },
    { id: 3, name: 'Office Chair', category: 'Furniture', price: 900, location: 'Islamabad, Pakistan', image: Chair, description: 'Ergonomic office chair with lumbar support.', condition: 'Fair', contactPhone: '+92 333 9876543', contactEmail: 'chair@example.com' },
    { id: 4, name: 'Power Drill', category: 'Tools & Equipment', price: 1100, location: 'Peshawar, Pakistan', image: Drill, description: 'Powerful drill for DIY projects.', condition: 'Good', contactPhone: '+92 345 5555555', contactEmail: 'drill@example.com' },
    { id: 5, name: 'Suzuki Alto', category: 'Vehicles', price: 4200, location: 'Multan, Pakistan', image: Alto, description: 'Compact hatchback for city driving.', condition: 'Excellent', contactPhone: '+92 300 1234567', contactEmail: 'alto@example.com' },
    { id: 6, name: 'Canon DSLR Camera', category: 'Electronics', price: 2300, location: 'Faisalabad, Pakistan', image: Camera, description: 'Professional DSLR camera for photography.', condition: 'Good', contactPhone: '+92 321 7654321', contactEmail: 'camera@example.com' },
  ];

  const browseItems = JSON.parse(localStorage.getItem('browseItems') || '[]');
  const homeItems = JSON.parse(localStorage.getItem('rentHubItems') || '[]');
  const allItems = [...defaultItems, ...browseItems, ...homeItems];

  const normalizeCategory = (cat) => {
    if (!cat) return [];
    if (cat.toLowerCase() === "property&land") return ["property", "land"];
    return [cat.toLowerCase()];
  };

  const selectedCategories = normalizeCategory(category);

  const filteredItems = allItems.filter(item => {
    return selectedCategories.includes(item.category.toLowerCase());
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PK').format(price);
  };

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

  return (
    <section className="pt-28 pb-16 px-6 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Header Section with Animation */}
        <div className={`flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
        }`}>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400 font-semibold">
              Category Rental
            </p>
            <Heading level={2} className="mt-3">
              {category} Listings
            </Heading>
          </div>
          <p className="text-slate-500 dark:text-slate-400">
            Showing {filteredItems.length} rental options
          </p>
        </div>

        {/* Items Grid */}
        {filteredItems.length === 0 ? (
          <div className={`text-center py-20 bg-white dark:bg-slate-800 rounded-3xl transition-all duration-500 delay-300 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}>
            <p className="text-2xl text-slate-400 dark:text-slate-500">No items found</p>
            <p className="text-slate-500 dark:text-slate-400 mt-2">No items available in this category</p>
            <Button 
              onClick={() => navigate('/browse')}
              variant="outline"
              className="mt-4 transition-all duration-300 hover:scale-105"
            >
              Browse All Categories
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className={`animate-fade-in-up cursor-pointer transition-all duration-500 hover:-translate-y-2`}
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedItem(item)}
              >
                <div className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                  <div className="relative overflow-hidden bg-slate-100 dark:bg-slate-700">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-48 object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-full text-slate-600 dark:text-slate-300">
                        {item.category}
                      </span>
                      <span className="text-blue-600 dark:text-blue-400 font-semibold">
                        Rs {formatPrice(item.price)}<span className="text-xs">/day</span>
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2 line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-3 line-clamp-2">
                      {item.description}
                    </p>

                    <div className="flex gap-2 flex-wrap mt-auto">
                      <span className={`text-xs px-3 py-1 rounded-full ${getConditionColor(item.condition)}`}>
                        {item.condition}
                      </span>
                      <span className="text-xs bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-full text-slate-600 dark:text-slate-300">
                        📍 {item.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Item Details Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 animate-fade-in"
          onClick={() => setSelectedItem(null)}
        >
          <div className="bg-white dark:bg-slate-800 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 p-6 flex justify-between items-center">
              <Heading level={2} className="mb-0">Item Details</Heading>
              <button
                onClick={() => setSelectedItem(null)}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors"
              >
                <X size={24} className="text-slate-700 dark:text-slate-300" />
              </button>
            </div>

            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Left Column - Image */}
                <div>
                  <div className="bg-slate-100 dark:bg-slate-700 rounded-2xl overflow-hidden">
                    <img 
                      src={selectedItem.image} 
                      alt={selectedItem.name}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  
                  <div className="mt-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getConditionColor(selectedItem.condition)}`}>
                      Condition: {selectedItem.condition || 'Not specified'}
                    </span>
                  </div>
                </div>

                {/* Right Column - Details */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{selectedItem.name}</h3>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">Rs. {formatPrice(selectedItem.price)}</span>
                      <span className="text-slate-500 dark:text-slate-400">per day</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                      <MapPin size={20} className="text-blue-500" />
                      <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Location</p>
                        <p className="font-medium">{selectedItem.location}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                      <Calendar size={20} className="text-blue-500" />
                      <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Category</p>
                        <p className="font-medium">{selectedItem.category}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Description</h4>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {selectedItem.description || "No description provided."}
                    </p>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-700 rounded-2xl p-5 space-y-3">
                    <h4 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                      <Phone size={18} />
                      Contact Information
                    </h4>
                    
                    {selectedItem.contactPhone && (
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600 dark:text-slate-300">Phone:</span>
                        <a 
                          href={`tel:${selectedItem.contactPhone}`}
                          className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
                        >
                          {selectedItem.contactPhone}
                        </a>
                      </div>
                    )}
                    
                    {selectedItem.contactEmail && (
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600 dark:text-slate-300">Email:</span>
                        <a 
                          href={`mailto:${selectedItem.contactEmail}`}
                          className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
                        >
                          {selectedItem.contactEmail}
                        </a>
                      </div>
                    )}

                    {!selectedItem.contactPhone && !selectedItem.contactEmail && (
                      <p className="text-slate-500 dark:text-slate-400 text-sm">Contact information not available</p>
                    )}
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button 
                      variant="primary" 
                      size="lg" 
                      className="flex-1 transition-all duration-300 hover:scale-105"
                      onClick={() => handleContactOwner(selectedItem)}
                    >
                      Contact Owner
                    </Button>
                    
                    <Button 
                      variant="outline" 
                      size="lg" 
                      className="flex-1 transition-all duration-300 hover:scale-105"
                      onClick={() => {
                        addToCart(selectedItem);
                        alert(`Added to cart: ${selectedItem.name}`);
                      }}
                    >
                      Add to Cart
                    </Button>
                  </div>

                  <div className="flex items-start gap-2 text-sm text-slate-500 dark:text-slate-400 bg-yellow-50 dark:bg-yellow-950 p-3 rounded-xl">
                    <AlertCircle size={16} className="text-yellow-600 dark:text-yellow-500 mt-0.5" />
                    <p>Please verify item details and condition before renting. Always meet in safe public places.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Custom Animations */}
      <style jsx>{`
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
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }
        
        .animate-scale-in {
          animation: scaleIn 0.3s ease-out;
        }
      `}</style>
    </section>
  );
};

export default CategoryItems;