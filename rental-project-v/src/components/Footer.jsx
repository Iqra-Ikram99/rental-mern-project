import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  const handleNavigation = (path, requiresAuth = false) => {
    if (requiresAuth && !isLoggedIn) {
      alert('Please login first to access this feature');
      navigate('/login');
    } else {
      navigate(path);
    }
  };

  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 pt-12 pb-6 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <Link to="/" className="inline-block">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-[#2A3D25] flex items-center justify-center text-white font-bold">
                  G
                </div>
                <span className="text-lg font-semibold text-slate-900 dark:text-white">Grab&Go</span>
              </div>
            </Link>
            <p className="text-sm">
              Rent anything, from anyone, anywhere in Pakistan.
            </p>
          </div>

          {/* Categories Section */}
          <div>
            <h3 className="text-slate-900 dark:text-white font-semibold mb-3">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => handleNavigation('/browse?category=Vehicles', true)}
                  className="hover:text-[#2A3D25] dark:hover:text-[#4a6741] transition-colors"
                >
                  Vehicles
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('/browse?category=Property', true)}
                  className="hover:text-[#2A3D25] dark:hover:text-[#4a6741] transition-colors"
                >
                  Property
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('/browse?category=Electronics', true)}
                  className="hover:text-[#2A3D25] dark:hover:text-[#4a6741] transition-colors"
                >
                  Electronics
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('/browse?category=Furniture', true)}
                  className="hover:text-[#2A3D25] dark:hover:text-[#4a6741] transition-colors"
                >
                  Furniture
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('/browse?category=Tools%20%26%20Equipment', true)}
                  className="hover:text-[#2A3D25] dark:hover:text-[#4a6741] transition-colors"
                >
                  Tools & Equipment
                </button>
              </li>
            </ul>
          </div>

          {/* Company Section - Public routes, no auth needed */}
          <div>
            <h3 className="text-slate-900 dark:text-white font-semibold mb-3">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="hover:text-[#2A3D25] dark:hover:text-[#4a6741] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#2A3D25] dark:hover:text-[#4a6741] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-[#2A3D25] dark:hover:text-[#4a6741] transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Get Started Section */}
          <div>
            <h3 className="text-slate-900 dark:text-white font-semibold mb-3">Get Started</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => handleNavigation('/add-item', true)}
                  className="hover:text-[#2A3D25] dark:hover:text-[#4a6741] transition-colors"
                >
                  List an Item
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('/browse', true)}
                  className="hover:text-[#2A3D25] dark:hover:text-[#4a6741] transition-colors"
                >
                  Browse All
                </button>
              </li>
              <li>
                <Link 
                  to="/signup"
                  className="hover:text-[#2A3D25] dark:hover:text-[#4a6741] transition-colors"
                >
                  Sign Up
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 pt-6 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Grab&Go. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;