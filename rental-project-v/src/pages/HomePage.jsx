// src/pages/HomePage.jsx - REFACTORED AND CLEAN
import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import HeroSection from '../components/HeroSection';
import CategoriesSection from '../components/CategoriesSection';
import FeaturedListings from '../components/FeaturedListings';
import WhyChooseUs from '../components/WhyChooseUs';
import About from '../pages/About';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';
import ItemDetailsModal from '../components/ItemDetailsModal';
import RequestRentalModal from '../components/RequestRentalModal'; // ADD THIS

import Honda from '../assets/Honda.png';
import Macbook from '../assets/Macbook.png';
import Chair from '../assets/Chair.png';
import Drill from '../assets/Drill.png';

const HomePage = () => {
  const navigate = useNavigate();

  const [selectedItem, setSelectedItem] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('isLoggedIn') === 'true';
  });

  const [showRequestModal, setShowRequestModal] = useState(false);
  const [selectedRequestItem, setSelectedRequestItem] = useState(null);
  
  useEffect(() => {
    const handleOpenRequestModal = (event) => {
      setSelectedRequestItem(event.detail.item);
      setShowRequestModal(true);
    };
    
    window.addEventListener('openRequestModal', handleOpenRequestModal);
    return () => window.removeEventListener('openRequestModal', handleOpenRequestModal);
  }, []);
  
  // Sample items for homepage display
  const sampleItems = useMemo(() => [
    { 
      id: 1, 
      name: "Honda City 2024", 
      category: "Vehicles", 
      price: 3000, 
      location: "Karachi, Pakistan", 
      image: Honda, 
      description: "Smooth city car for family trips.", 
      condition: "Excellent",
      contactPhone: "+92 300 1234567",
      contactEmail: "honda@example.com",
      securityDeposit: 1500,
      owner: "sampleOwner1" 
    },
    { 
      id: 2, 
      name: "MacBook Pro 16\" M3", 
      category: "Electronics", 
      price: 2000, 
      location: "Lahore, Pakistan", 
      image: Macbook, 
      description: "High performance laptop for developers.", 
      condition: "Excellent",
      contactPhone: "+92 321 7654321",
      contactEmail: "macbook@example.com",
      securityDeposit: 500,
      owner: "sampleOwner2"
    },
    { 
      id: 3, 
      name: "Modern Office Chair", 
      category: "Furniture", 
      price: 5000, 
      location: "Islamabad, Pakistan", 
      image: Chair, 
      description: "Ergonomic office chair with lumbar support.", 
      condition: "Excellent",
      contactPhone: "+92 333 9876543",
      contactEmail: "chair@example.com",
      securityDeposit: 500,
      owner: "sampleOwner3"
    },
    { 
      id: 4, 
      name: "Power Drill Set – DeWalt", 
      category: "Tools & Equipment", 
      price: 250, 
      location: "Peshawar, Pakistan", 
      image: Drill, 
      description: "Professional power tools set.", 
      condition: "Good",
      contactPhone: "+92 345 5555555",
      contactEmail: "tools@example.com",
      securityDeposit: 100,
      owner: "sampleOwner4"
    },
  ], []);

  // Get stored items from localStorage
  const storedItems = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('rentHubItems') || '[]');
    } catch (error) {
      console.error('Error loading stored items:', error);
      return [];
    }
  }, []);

  // Combine items for homepage display 
  const displayItems = useMemo(() => {
    const allItems = [...sampleItems, ...storedItems];
    return allItems.slice(0, 4);
  }, [sampleItems, storedItems]);

  // Check login status on mount
  useEffect(() => {
    const checkAuth = () => {
      setIsLoggedIn(localStorage.getItem('isLoggedIn') === 'true');
    };
    
    window.addEventListener('authChanged', checkAuth);
    return () => window.removeEventListener('authChanged', checkAuth);
  }, []);

  // Handlers
  const handleCategoryClick = (category) => {
    navigate(`/browse?category=${category}`);
  };

  const handleSearch = (term) => {
    if (term && term.trim()) {
      navigate(`/browse?search=${encodeURIComponent(term)}`);
    } else {
      navigate('/browse');
    }
  };

  const handleViewDetails = (item) => {
    if (!isLoggedIn) {
      alert('Please login first to view item details');
      navigate('/login');
      return;
    }
    setSelectedItem(item);
  };

  const handleAddToCart = (item) => {
    if (!isLoggedIn) {
      alert('Please login first to add items to cart');
      navigate('/login');
      return;
    }
    
    try {
      const cart = JSON.parse(localStorage.getItem('rentHubCart') || '[]');
      const existingItem = cart.find(cartItem => cartItem.id === item.id);
      
      if (existingItem) {
        alert('Item already in cart!');
      } else {
        cart.push({ ...item, quantity: 1 });
        localStorage.setItem('rentHubCart', JSON.stringify(cart));
        alert('Added to cart! 🛒');
        window.dispatchEvent(new Event('authChanged'));
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Failed to add item to cart');
    }
  };

  const handleViewAll = () => {
    if (!isLoggedIn) {
      alert('Please login first to browse items');
      navigate('/login');
    } else {
      navigate('/browse');
    }
  };

  const handleCloseModal = () => {
    setSelectedItem(null);
  };

  return (
    <>
      <HeroSection onSearch={handleSearch} />
      <CategoriesSection onCategoryClick={handleCategoryClick} />
      <FeaturedListings 
        items={displayItems}
        onViewDetails={handleViewDetails}
        onAddToCart={handleAddToCart}
        onViewAll={handleViewAll}
      />
      <WhyChooseUs />
      <About />
      <CTASection isLoggedIn={isLoggedIn} />
      <Footer />

      {selectedItem && (
        <ItemDetailsModal item={selectedItem} onClose={handleCloseModal} />
      )}

      {/* Request Rental Modal */}
      {showRequestModal && selectedRequestItem && (
        <RequestRentalModal
          item={selectedRequestItem}
          onClose={() => {
            setShowRequestModal(false);
            setSelectedRequestItem(null);
          }}
          onSuccess={() => {
            // Optional: Show success message or refresh
          }}
          currentUser={JSON.parse(localStorage.getItem('user') || '{}')}
        />
      )}
    </>
  );
};

export default HomePage;