// src/components/ItemCard.jsx
// What this does: Displays a single item as a card in grids (Browse page, Dashboard, etc.)
// Links to: Browse.jsx (main usage), Cart.jsx, UserDashboard.jsx,
//           Login.jsx (if user not logged in), ItemDetailsModal.jsx

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from './Button';

const ItemCard = ({ item = {}, onViewDetails, onAddToCart }) => {
  const navigate = useNavigate();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Destructure item props with fallback values
  const {
    title = 'Untitled Item',
    image = 'https://picsum.photos/id/1015/600/400',
    price = 0,
    category = 'Other',
    location = '',
    owner = null,
    ownerId = null,
    description = '',
    condition = 'Good',
    securityDeposit = null
  } = item;

  // Format price in PKR currency
  const formattedPrice = new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);

  // Check if user is logged in
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  // Handle View Details button click
  const handleViewDetailsClick = (e) => {
    e.stopPropagation();
    if (!isLoggedIn) {
      alert('Please login first to view item details');
      navigate('/login');
      return;
    }
    
    // Prepare full item data for modal
    const fullItem = {
      ...item,
      _id: item.id,
      name: title,
      owner: owner || ownerId,
      image: image,
      price: price,
      category: category,
      location: location,
      description: description,
      condition: condition,
      securityDeposit: securityDeposit
    };
    
    if (onViewDetails) onViewDetails(fullItem);
  };

  // Handle Add to Cart button click
  const handleAddToCartClick = (e) => {
    e.stopPropagation();
    if (!isLoggedIn) {
      alert('Please login first to add items to cart');
      navigate('/login');
      return;
    }
    if (onAddToCart) onAddToCart(item);
  };

  // Get category badge color - different colors for different categories
  const getCategoryColor = (cat) => {
    const colors = {
      // Vehicles - Dark Green
      'Vehicles': 'bg-emerald-700 text-white',
      // Property - Blue
      'Property': 'bg-blue-600 text-white',
      // Electronics - Purple
      'Electronics': 'bg-purple-600 text-white',
      // Furniture - Orange
      'Furniture': 'bg-orange-600 text-white',
      // Tools & Equipment - Gray
      'Tools & Equipment': 'bg-gray-700 text-white',
      // Clothing - Pink
      'Clothing': 'bg-pink-600 text-white',
      // Sports Equipment - Green
      'Sports Equipment': 'bg-green-600 text-white',
      // Books - Amber
      'Books': 'bg-amber-600 text-white',
      // Music Equipment - Indigo
      'Music Equipment': 'bg-indigo-600 text-white',
      // Default for anything else
      'Other': 'bg-slate-600 text-white',
    };
    return colors[cat] || 'bg-slate-600 text-white';
  };

  return (
    <div className="group cursor-pointer bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden hover:shadow-xl dark:hover:shadow-slate-800 hover:-translate-y-1 transition-all duration-300 w-full flex flex-col h-full">
      
      {/* Image Section with Loading State */}
      <div className="relative overflow-hidden bg-gray-100 dark:bg-slate-700">
        
        {/* Loading skeleton */}
        {!imgLoaded && !imgError && (
          <div className="w-full aspect-video bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 dark:from-slate-700 dark:via-slate-600 dark:to-slate-700 animate-pulse" />
        )}

        {/* Actual Image */}
        {!imgError ? (
          <img
            src={image}
            alt={title}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            onError={() => {
              setImgError(true);
              setImgLoaded(true);
            }}
            className={`w-full aspect-video object-cover transition-all duration-500 ${
              imgLoaded ? 'opacity-100 group-hover:scale-105' : 'opacity-0'
            }`}
          />
        ) : (
          // Fallback when image fails to load
          <div className="w-full aspect-video flex items-center justify-center bg-gray-100 dark:bg-slate-700">
            <span className="text-gray-400 dark:text-slate-500 text-sm">📷 No Image</span>
          </div>
        )}

        {/* Category Badge - top left corner */}
        <div className={`absolute top-3 left-3 text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg ${getCategoryColor(category)}`}>
          {category}
        </div>

        {/* Price Badge - visible on mobile only (bottom right) */}
        <div className="absolute bottom-3 right-3 bg-white/95 dark:bg-slate-800/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-lg md:hidden">
          <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400">{formattedPrice}</span>
          <span className="text-xs text-slate-500 dark:text-slate-400">/day</span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex flex-col flex-1">
        
        {/* Item Title */}
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white line-clamp-2 mb-2 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
          {title}
        </h3>
        
        {/* Location (if provided) */}
        {location && (
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-3 flex items-center gap-1">
            <span>📍</span> {location}
          </p>
        )}

        {/* Price and Buttons Section - pushes to bottom */}
        <div className="mt-auto">
          
          {/* Price - visible on desktop only */}
          <div className="hidden md:flex items-baseline gap-1 mb-4">
            <span className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">
              {formattedPrice}
            </span>
            <span className="text-slate-500 dark:text-slate-400 text-sm">/day</span>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button
              onClick={handleViewDetailsClick}
              variant="outline"
              size="sm"
              className="flex-1"
            >
              View Details
            </Button>
            
            <Button
              onClick={handleAddToCartClick}
              variant="primary"
              size="sm"
              className="flex-1"
            >
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;