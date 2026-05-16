// src/components/Navbar.jsx
// What this does: Shows the top navigation bar on every page with notification bell
// Links to: Login.jsx, Signup.jsx, Cart.jsx, Browse.jsx, Dashboard.jsx, About.jsx

import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, Sun, Moon, Menu, X, Bell } from 'lucide-react';
import { getNotifications, markNotificationAsRead, markAllNotificationsAsRead } from '../services/api';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // UI State
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode]  = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  
  // Auth State
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('isLoggedIn') === 'true';
  });
  const [userName, setUserName] = useState(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return user.fullName || '';
  });
  const [cartCount, setCartCount] = useState(0);
  
  // Notification State
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loadingNotifications, setLoadingNotifications] = useState(false);

  // Check if current page is homepage (for transparent navbar effect)
  const isHomePage = location.pathname === '/';

  // Load saved theme from localStorage when component mounts
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Save theme preference when darkMode changes
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Change navbar style when user scrolls down
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch notifications from backend
  const fetchNotifications = async () => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!loggedIn) {
      setNotifications([]);
      setUnreadCount(0);
      return;
    }
    
    setLoadingNotifications(true);
    try {
      const response = await getNotifications();
      let notifs = [];
      if (response.data?.data) {
        notifs = response.data.data;
      } else if (Array.isArray(response.data)) {
        notifs = response.data;
      } else if (response.data?.notifications) {
        notifs = response.data.notifications;
      }
      
      setNotifications(notifs);
      const unread = notifs.filter(n => !n.isRead).length;
      setUnreadCount(unread);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setLoadingNotifications(false);
    }
  };

  // Mark single notification as read
  const handleMarkAsRead = async (notificationId) => {
    try {
      await markNotificationAsRead(notificationId);
      // Update local state
      setNotifications(prev => 
        prev.map(n => n._id === notificationId ? { ...n, isRead: true } : n)
      );
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  // Mark all notifications as read
  const handleMarkAllAsRead = async () => {
    try {
      await markAllNotificationsAsRead();
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
      setUnreadCount(0);
    } catch (error) {
      console.error('Error marking all as read:', error);
    }
  };

  // Handle notification click
  const handleNotificationClick = (notification) => {
    if (!notification.isRead) {
      handleMarkAsRead(notification._id);
    }
    
    // Navigate based on notification type
    if (notification.type === 'request_approved') {
      navigate('/dashboard?tab=my-rentals');
    } else if (notification.type === 'request_rejected') {
      navigate('/browse');
    } else if (notification.type === 'new_request') {
      navigate('/dashboard?tab=requests');
    }
    
    setShowNotifications(false);
  };

  // Get cart count from backend
  const fetchCartCount = async () => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!loggedIn) {
      setCartCount(0);
      return;
    }
    
    try {
      const { getCart } = await import('../services/api');
      const response = await getCart();
      const totalItems = response.data?.data?.totalItems || 0;
      setCartCount(totalItems);
    } catch (error) {
      console.error('Error fetching cart count:', error);
      setCartCount(0);
    }
  };

  // Update navbar when login status changes
  useEffect(() => {
    const updateNavbar = async () => {
      const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
      setIsLoggedIn(loggedIn);
      
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      setUserName(user.fullName || '');
      
      if (loggedIn) {
        await fetchCartCount();
        await fetchNotifications();
      } else {
        setCartCount(0);
        setNotifications([]);
        setUnreadCount(0);
      }
    };

    // Listen for events
    window.addEventListener('authChanged', updateNavbar);
    window.addEventListener('notificationChanged', fetchNotifications);
    updateNavbar();

    return () => {
      window.removeEventListener('authChanged', updateNavbar);
      window.removeEventListener('notificationChanged', fetchNotifications);
    };
  }, []);

  // Toggle dark/light mode
  const toggleDarkMode = () => setDarkMode(!darkMode);

  // Close notifications dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (showNotifications && !e.target.closest('.notifications-dropdown')) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [showNotifications]);

  // Handle user logout
  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('token');
      localStorage.removeItem('isLoggedIn');
      localStorage.removeItem('user');
      
      setIsLoggedIn(false);
      setUserName('');
      setCartCount(0);
      setNotifications([]);
      setUnreadCount(0);
      
      window.dispatchEvent(new Event('authChanged'));
      navigate('/login');
    }
  };

  // ---------- STYLES ----------
  
  const getNavbarClass = () => {
    if (isHomePage) {
      if (scrolled) {
        return 'bg-white/70 backdrop-blur-md shadow-sm';
      }
      return 'bg-transparent';
    }
    return 'bg-white dark:bg-slate-900 shadow-md';
  };

  const getTextClass = () => {
    if (isHomePage) {
      if (scrolled) {
        return 'text-gray-700';
      }
      return 'text-white';
    }
    return 'text-gray-700 dark:text-gray-200';
  };

  const getLogoClass = () => {
    if (isHomePage) {
      if (scrolled) {
        return 'text-[#2A3D25]';
      }
      return 'text-white';
    }
    return 'text-[#2A3D25]';
  };

  const getLoginButtonClass = () => {
    if (isHomePage && !scrolled) {
      return 'bg-white/20 backdrop-blur-sm text-white border border-white/30 hover:bg-white/30';
    }
    return 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700';
  };

  // ---------- RENDER ----------
  
  return (
    <>
      <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${getNavbarClass()}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link to="/" className={`text-3xl font-extrabold tracking-tight ${getLogoClass()} transition-colors duration-300 hover:scale-105 transform transition-transform`}>
              Grab&Go
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              <Link to="/" className={`${getTextClass()} hover:text-[#2A3D25] transition-colors duration-300 font-medium`}>
                Home
              </Link>
              <Link to="/about" className={`${getTextClass()} hover:text-[#2A3D25] transition-colors duration-300 font-medium`}>
                About Us
              </Link>
              <Link to="/browse" className={`${getTextClass()} hover:text-[#2A3D25] transition-colors duration-300 font-medium`}>
                Browse
              </Link>
              {isLoggedIn && (
                <Link to="/dashboard" className={`${getTextClass()} hover:text-[#2A3D25] transition-colors duration-300 font-medium`}>
                  Dashboard
                </Link>
              )}
            </div>

            {/* Desktop Right Section */}
            <div className="hidden md:flex items-center gap-3">

              {/* Dark/Light mode toggle */}
              <button
                onClick={toggleDarkMode}
                className={`p-2 rounded-lg transition-colors duration-300 hover:bg-white/10`}
              >
                {darkMode ? 
                  <Sun size={20} className={getTextClass()} /> : 
                  <Moon size={20} className={getTextClass()} />
                }
              </button>

              {/* Notification Bell */}
              {isLoggedIn && (
                <div className="relative notifications-dropdown">
                  <button
                    onClick={() => setShowNotifications(!showNotifications)}
                    className={`relative p-2 rounded-lg transition-colors duration-300 hover:bg-white/10`}
                  >
                    <Bell size={20} className={getTextClass()} />
                    {unreadCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                        {unreadCount > 9 ? '9+' : unreadCount}
                      </span>
                    )}
                  </button>

                  {/* Notifications Dropdown */}
                  {showNotifications && (
                    <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden z-50">
                      <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                        <h3 className="font-semibold text-slate-900 dark:text-white">Notifications</h3>
                        {unreadCount > 0 && (
                          <button
                            onClick={handleMarkAllAsRead}
                            className="text-xs text-emerald-600 hover:text-emerald-700"
                          >
                            Mark all as read
                          </button>
                        )}
                      </div>
                      
                      <div className="max-h-96 overflow-y-auto">
                        {loadingNotifications ? (
                          <div className="p-4 text-center text-slate-500">Loading...</div>
                        ) : notifications.length === 0 ? (
                          <div className="p-4 text-center text-slate-500">No notifications yet</div>
                        ) : (
                          notifications.map((notif) => (
                            <div
                              key={notif._id}
                              onClick={() => handleNotificationClick(notif)}
                              className={`p-4 border-b border-slate-100 dark:border-slate-700 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors ${
                                !notif.isRead ? 'bg-emerald-50 dark:bg-emerald-900/20' : ''
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <div className={`w-2 h-2 rounded-full mt-2 ${!notif.isRead ? 'bg-emerald-500' : 'bg-transparent'}`}></div>
                                <div className="flex-1">
                                  <p className="text-sm text-slate-700 dark:text-slate-300">
                                    {notif.message}
                                  </p>
                                  <p className="text-xs text-slate-400 mt-1">
                                    {new Date(notif.createdAt).toLocaleDateString()}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Shopping Cart */}
              <Link to="/cart" className={`relative p-2 rounded-lg transition-colors duration-300 hover:bg-white/10`}>
                <ShoppingCart size={20} className={getTextClass()} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#D4755B] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Auth Buttons */}
              {isLoggedIn ? (
                <>
                  <span className={`text-sm ${getTextClass()} font-medium`}>
                    Hi, {userName.split(' ')[0] || 'User'}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="bg-[#D4755B] hover:bg-[#c4654d] text-white px-4 py-2 rounded-full transition-all duration-300 text-sm font-medium"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex items-center gap-3">
                  <Link
                    to="/login"
                    className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${getLoginButtonClass()}`}
                  >
                    Log in
                  </Link>
                  <Link
                    to="/signup"
                    className="px-5 py-2 rounded-full bg-[#2A3D25] text-white text-sm font-semibold hover:bg-[#1E3D1A] hover:scale-105 transform transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors duration-300 hover:bg-white/10`}
            >
              {isMobileMenuOpen ? 
                <X className={getTextClass()} /> : 
                <Menu className={getTextClass()} />
              }
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className={`md:hidden ${scrolled ? 'bg-white/95 backdrop-blur-md' : 'bg-black/90 backdrop-blur-md'} border-t ${scrolled ? 'border-gray-200' : 'border-white/20'}`}>
            <div className="px-4 py-4 space-y-3">
              
              <Link to="/" className={`block py-2 font-medium ${scrolled ? 'text-gray-700 hover:text-[#2A3D25]' : 'text-white hover:text-[#2A3D25]'} transition-colors`} onClick={() => setIsMobileMenuOpen(false)}>
                Home
              </Link>
              <Link to="/about" className={`block py-2 font-medium ${scrolled ? 'text-gray-700 hover:text-[#2A3D25]' : 'text-white hover:text-[#2A3D25]'} transition-colors`} onClick={() => setIsMobileMenuOpen(false)}>
                About Us
              </Link>
              <Link to="/browse" className={`block py-2 font-medium ${scrolled ? 'text-gray-700 hover:text-[#2A3D25]' : 'text-white hover:text-[#2A3D25]'} transition-colors`} onClick={() => setIsMobileMenuOpen(false)}>
                Browse
              </Link>
              {isLoggedIn && (
                <Link to="/dashboard" className={`block py-2 font-medium ${scrolled ? 'text-gray-700 hover:text-[#2A3D25]' : 'text-white hover:text-[#2A3D25]'} transition-colors`} onClick={() => setIsMobileMenuOpen(false)}>
                  Dashboard
                </Link>
              )}
              
              {/* Notification bell for mobile */}
              {isLoggedIn && unreadCount > 0 && (
                <div className="flex items-center gap-2 py-2">
                  <Bell size={18} className={scrolled ? 'text-gray-700' : 'text-white'} />
                  <span className={`text-sm ${scrolled ? 'text-gray-700' : 'text-white'}`}>
                    {unreadCount} new notification{unreadCount !== 1 ? 's' : ''}
                  </span>
                </div>
              )}
              
              {/* Mobile auth buttons */}
              <div className={`pt-4 border-t ${scrolled ? 'border-gray-200' : 'border-white/20'}`}>
                {isLoggedIn ? (
                  <>
                    <span className={`block py-2 font-medium ${scrolled ? 'text-gray-700' : 'text-white'}`}>
                      Hi, {userName.split(' ')[0] || 'User'}
                    </span>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full bg-[#D4755B] text-white py-2 rounded-full hover:bg-[#c4654d] transition-all font-medium"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col gap-3">
                    <Link
                      to="/login"
                      className={`block text-center px-4 py-2 rounded-full transition-all font-medium ${
                        scrolled 
                          ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
                          : 'bg-white/20 backdrop-blur-sm text-white border border-white/30 hover:bg-white/30'
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Log in
                    </Link>
                    <Link
                      to="/signup"
                      className="block text-center px-4 py-2 rounded-full bg-[#2A3D25] text-white font-semibold hover:bg-[#1E3D1A] transition-all shadow-md"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Get Started
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;