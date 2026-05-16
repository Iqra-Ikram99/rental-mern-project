// src/pages/Browse.jsx
// What this does: Main page where users search, filter, and view rental items

import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Plus, Search, Filter, MapPin } from 'lucide-react';

import ItemCard from '../components/ItemCard';
import ItemDetailsModal from '../components/ItemDetailsModal';
import { getItems, addToCart } from '../services/api';

// Maps category names from URL to match sample item categories
const normalizeCategory = (category) => {
  const categoryMap = {
    'Property & Land': 'Property',
    'Property%20%26%20Land': 'Property',
    'Vehicles': 'Vehicles',
    'Electronics': 'Electronics',
    'Furniture': 'Furniture',
    'Tools & Equipment': 'Tools & Equipment',
    'Sports Equipment': 'Sports Equipment',
    'Clothing': 'Clothing',
    'Books': 'Books',
    'Other': 'Other'
  };
  return categoryMap[category] || category;
};

// Cities list for filter dropdown
const CITIES = [
  "All", "Karachi", "Lahore", "Islamabad", "Rawalpindi", 
  "Peshawar", "Quetta", "Multan", "Faisalabad", "Gujranwala", "Sialkot", "Hyderabad"
];

// Function to extract city from location string
const extractCityFromLocation = (location) => {
  if (!location) return '';
  // Location format: "Karachi, Pakistan" -> extract "Karachi"
  const parts = location.split(',');
  return parts[0].trim();
};

// Sample items with city field added
const SAMPLE_ITEMS = [
  { 
    _id: "sample1", 
    name: "Honda City 2024", 
    category: "Vehicles", 
    price: 3000, 
    location: "Karachi, Pakistan",
    city: "Karachi", 
    image: "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=400", 
    description: "Smooth city car for family trips.", 
    condition: "Excellent",
    securityDeposit: 15000,
    owner: "sampleOwner1"
  },
  { 
    _id: "sample2", 
    name: "MacBook Pro 16\" M3", 
    category: "Electronics", 
    price: 2000, 
    location: "Lahore, Pakistan",
    city: "Lahore", 
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400", 
    description: "High performance laptop for developers.", 
    condition: "Excellent",
    securityDeposit: 50000,
    owner: "sampleOwner2"
  },
  { 
    _id: "sample3", 
    name: "Modern Office Chair", 
    category: "Furniture", 
    price: 5000, 
    location: "Islamabad, Pakistan",
    city: "Islamabad", 
    image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=400", 
    description: "Ergonomic office chair.", 
    condition: "Excellent",
    securityDeposit: 5000,
    owner: "sampleOwner3"
  },
  { 
    _id: "sample4", 
    name: "Power Drill Set – DeWalt", 
    category: "Tools & Equipment", 
    price: 250, 
    location: "Peshawar, Pakistan",
    city: "Peshawar", 
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400", 
    description: "Professional power tools set.", 
    condition: "Good",
    securityDeposit: 5000,
    owner: "sampleOwner4"
  },
  { 
    _id: "sample5", 
    name: "Sony Camera A7III", 
    category: "Electronics", 
    price: 1500, 
    location: "Karachi, Pakistan",
    city: "Karachi", 
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400", 
    description: "Professional mirrorless camera.", 
    condition: "Excellent",
    securityDeposit: 30000,
    owner: "sampleOwner5"
  },
  { 
    _id: "sample6", 
    name: "Mountain Bike", 
    category: "Sports Equipment", 
    price: 300, 
    location: "Islamabad, Pakistan",
    city: "Islamabad", 
    image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=400", 
    description: "Excellent mountain bike.", 
    condition: "Good",
    securityDeposit: 5000,
    owner: "sampleOwner6"
  },
  { 
    _id: "sample7", 
    name: "3 Bedroom Apartment", 
    category: "Property", 
    price: 50000, 
    location: "Lahore, Pakistan",
    city: "Lahore", 
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400", 
    description: "Spacious apartment.", 
    condition: "Excellent",
    securityDeposit: 100000,
    owner: "sampleOwner7"
  },
  { 
    _id: "sample8", 
    name: "Luxury Sofa Set", 
    category: "Furniture", 
    price: 8000, 
    location: "Karachi, Pakistan",
    city: "Karachi", 
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400", 
    description: "Luxury 3-seater sofa.", 
    condition: "Excellent",
    securityDeposit: 15000,
    owner: "sampleOwner8"
  }
];

const Browse = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCity, setSelectedCity] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);
  const [items, setItems] = useState(SAMPLE_ITEMS);
  const [loading, setLoading] = useState(true);
  const [usingSampleData, setUsingSampleData] = useState(true);
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const categories = useMemo(() => [
    "All", "Vehicles", "Property", "Electronics", "Furniture",
    "Tools & Equipment", "Clothing", "Sports Equipment", "Books", "Music Equipment", "Other"
  ], []);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Filter items function - works for both API and sample items
  const filterItems = (itemsToFilter, category, city, search) => {
    let filtered = [...itemsToFilter];
    
    // Apply category filter
    if (category && category !== 'All') {
      filtered = filtered.filter(item => item.category === category);
    }
    
    // Apply city filter
    if (city && city !== 'All') {
      filtered = filtered.filter(item => {
        // Check if item has city field, otherwise extract from location
        const itemCity = item.city || extractCityFromLocation(item.location);
        return itemCity === city;
      });
    }
    
    // Apply search filter
    if (search) {
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase()) ||
        (item.description && item.description.toLowerCase().includes(search.toLowerCase()))
      );
    }
    
    return filtered;
  };

  // Load items from API
  const loadItems = useCallback(async () => {
    setLoading(true);
    
    try {
      // Call API with all filters
      const response = await getItems(debouncedSearch, selectedCategory, selectedCity);
      
      // Handle different response formats
      let itemsData = null;
      if (response.data && response.data.data) {
        itemsData = response.data.data;
      } else if (response.data && Array.isArray(response.data)) {
        itemsData = response.data;
      } else if (response.data && response.data.items) {
        itemsData = response.data.items;
      } else if (Array.isArray(response)) {
        itemsData = response;
      }
      
      if (itemsData && itemsData.length > 0) {
        // Apply additional frontend filtering to ensure city filter works
        const filtered = filterItems(itemsData, selectedCategory, selectedCity, '');
        setItems(filtered);
        setUsingSampleData(false);
      } else {
        // Filter sample items
        const filtered = filterItems(SAMPLE_ITEMS, selectedCategory, selectedCity, debouncedSearch);
        setItems(filtered);
        setUsingSampleData(true);
      }
    } catch (error) {
      console.error('Error loading items:', error);
      // Filter sample items on error
      const filtered = filterItems(SAMPLE_ITEMS, selectedCategory, selectedCity, debouncedSearch);
      setItems(filtered);
      setUsingSampleData(true);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, selectedCategory, selectedCity]);

  // Reload items when filters change
  useEffect(() => {
    loadItems();
  }, [loadItems]);

  // Read URL params on mount
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const urlSearch = params.get('search');
    let urlCategory = params.get('category');
    const urlCity = params.get('city');
    
    if (urlCategory) {
      urlCategory = normalizeCategory(urlCategory);
    }

    if (urlSearch) setSearchTerm(urlSearch);
    if (urlCategory && urlCategory !== 'All') setSelectedCategory(urlCategory);
    if (urlCity && urlCity !== 'All') setSelectedCity(urlCity);
  }, []);

  const handleViewDetails = (item) => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!isLoggedIn) {
      alert('Please login first to view item details');
      navigate('/login');
      return;
    }
    setSelectedItem(item);
  };

  const handleCloseModal = () => {
    setSelectedItem(null);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    const params = new URLSearchParams(location.search);
    if (term) params.set('search', term);
    else params.delete('search');
    navigate(`/browse?${params.toString()}`, { replace: true });
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    const params = new URLSearchParams(location.search);
    if (category !== 'All') params.set('category', category);
    else params.delete('category');
    navigate(`/browse?${params.toString()}`, { replace: true });
  };

  const handleCityChange = (city) => {
    setSelectedCity(city);
    const params = new URLSearchParams(location.search);
    if (city !== 'All') params.set('city', city);
    else params.delete('city');
    navigate(`/browse?${params.toString()}`, { replace: true });
  };

  const handleAddToCart = async (item) => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!isLoggedIn) {
      alert('Please login first to add items to cart');
      navigate('/login');
      return;
    }
    
    if (usingSampleData || item._id.toString().startsWith('sample')) {
      try {
        const cart = JSON.parse(localStorage.getItem('rentHubCart') || '[]');
        const existingItem = cart.find(cartItem => cartItem.id === item._id);
        
        if (existingItem) {
          alert('Item already in cart!');
        } else {
          cart.push({ 
            id: item._id,
            name: item.name,
            category: item.category,
            price: item.price,
            location: item.location,
            image: item.image,
            quantity: 1
          });
          localStorage.setItem('rentHubCart', JSON.stringify(cart));
          alert('Added to cart! 🛒');
          window.dispatchEvent(new Event('authChanged'));
        }
      } catch (error) {
        console.error('Error adding to cart:', error);
        alert('Failed to add item to cart');
      }
    } else {
      try {
        await addToCart({
          itemId: item._id,
          name: item.name,
          category: item.category,
          price: item.price,
          location: item.location,
          image: item.image,
          quantity: 1
        });
        alert('Added to cart! 🛒');
        window.dispatchEvent(new Event('authChanged'));
      } catch (error) {
        console.error('Error adding to cart:', error);
        alert('Failed to add to cart');
      }
    }
  };

  return (
    <div className="pt-24 pb-16 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                Browse Rentals
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Discover amazing items from people around you
              </p>
              {usingSampleData && items.length > 0 && (
                <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-xs">
                  <span>✨</span>
                  <span>Showing sample items — add your own rentals!</span>
                </div>
              )}
            </div>
            
            <button
              onClick={() => navigate('/add-item')}
              className="group relative inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
            >
              <Plus size={20} className="group-hover:rotate-90 transition-transform duration-200" />
              <span>List Your Item</span>
            </button>
          </div>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Search input */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search by name, category or description..."
                className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              />
            </div>
            
            {/* Category filter */}
            <div className="relative">
              <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <select
                value={selectedCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent appearance-none cursor-pointer"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* City filter */}
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <select
                value={selectedCity}
                onChange={(e) => handleCityChange(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent appearance-none cursor-pointer"
              >
                {CITIES.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600 dark:text-gray-400">
            Showing <span className="font-semibold text-gray-900 dark:text-white">{items.length}</span> rental{items.length !== 1 ? 's' : ''}
            {debouncedSearch && <span> for "<span className="font-medium">{debouncedSearch}</span>"</span>}
            {selectedCategory !== 'All' && <span> in <span className="font-medium">{selectedCategory}</span></span>}
            {selectedCity !== 'All' && <span> in <span className="font-medium">{selectedCity}</span></span>}
            {usingSampleData && items.length > 0 && (
              <span className="ml-2 text-xs text-amber-600 dark:text-amber-400">(sample data)</span>
            )}
          </p>
          {loading && (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm text-gray-500">Loading...</span>
            </div>
          )}
        </div>

        {/* Items Grid */}
        {items.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-2xl">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-xl text-gray-500 dark:text-gray-400 mb-2">No items found</p>
            <p className="text-gray-400 dark:text-gray-500 mb-6">Try changing your search, category, or city filter</p>
            <button
              onClick={() => { handleSearch(''); handleCategoryChange('All'); handleCityChange('All'); }}
              className="px-6 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((item, index) => (
              <div
                key={item._id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${Math.min(index * 0.05, 0.5)}s` }}
              >
                <ItemCard
                  item={{
                    id: item._id,
                    title: item.name,
                    image: item.image,
                    price: item.price,
                    category: item.category,
                    location: item.location,
                    owner: item.owner,
                    ownerId: item.owner,
                    description: item.description,
                    condition: item.condition,
                    securityDeposit: item.securityDeposit,
                    contactPhone: item.contactPhone,
                    contactEmail: item.contactEmail
                  }}
                  onViewDetails={() => handleViewDetails(item)}
                  onAddToCart={() => handleAddToCart(item)}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedItem && <ItemDetailsModal item={selectedItem} onClose={handleCloseModal} />}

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
          animation: fadeInUp 0.4s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default Browse;