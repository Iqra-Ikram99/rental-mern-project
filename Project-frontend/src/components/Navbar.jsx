// src/components/Navbar.jsx
import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, Sun, Moon, Menu, X, Bell } from 'lucide-react';
import { getNotifications, markNotificationAsRead, markAllNotificationsAsRead } from '../services/api';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('isLoggedIn') === 'true';
  });
  const [userName, setUserName] = useState(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return user.fullName || '';
  });
  const [cartCount, setCartCount] = useState(0);
  
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fetchNotifications = async () => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!loggedIn) {
      setNotifications([]);
      setUnreadCount(0);
      return;
    }
    
    try {
      const response = await getNotifications();
      let notifs = [];
      if (response.data?.data) {
        notifs = response.data.data;
      } else if (Array.isArray(response.data)) {
        notifs = response.data;
      }
      setNotifications(notifs);
      setUnreadCount(notifs.filter(n => !n.isRead).length);
    } catch (error) {
      console.log('Error fetching notifications:', error);
      setNotifications([]);
      setUnreadCount(0);
    }
  };

  const handleMarkAsRead = async (notificationId) => {
    try {
      await markNotificationAsRead(notificationId);
      setNotifications(prev => 
        prev.map(n => n._id === notificationId ? { ...n, isRead: true } : n)
      );
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await markAllNotificationsAsRead();
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
      setUnreadCount(0);
    } catch (error) {
      console.error('Error marking all as read:', error);
    }
  };

  const handleNotificationClick = (notification) => {
    if (!notification.isRead) {
      handleMarkAsRead(notification._id);
    }
    if (notification.type === 'request_approved') {
      navigate('/checkout');
    } else if (notification.type === 'new_request') {
      navigate('/dashboard?tab=requests');
    }
    setShowNotifications(false);
  };

  const fetchCartCount = async () => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!loggedIn) {
      setCartCount(0);
      return;
    }
    try {
      const { getCart } = await import('../services/api');
      const response = await getCart();
      setCartCount(response.data?.data?.totalItems || 0);
    } catch (error) {
      console.log(error);
      setCartCount(0);
    }
  };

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

    window.addEventListener('authChanged', updateNavbar);
    window.addEventListener('notificationChanged', fetchNotifications);
    updateNavbar();
    return () => {
      window.removeEventListener('authChanged', updateNavbar);
      window.removeEventListener('notificationChanged', fetchNotifications);
    };
  }, []);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (showNotifications && !e.target.closest('.notifications-dropdown')) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [showNotifications]);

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

  const getNavbarClass = () => {
    if (isHomePage) {
      if (scrolled) return 'bg-white/70 backdrop-blur-md shadow-sm';
      return 'bg-transparent';
    }
    return 'bg-white dark:bg-slate-900 shadow-md';
  };

  const getTextClass = () => {
    if (isHomePage) {
      if (scrolled) return 'text-gray-700';
      return 'text-white';
    }
    return 'text-gray-700 dark:text-gray-200';
  };

  const getLogoClass = () => {
    if (isHomePage) {
      if (scrolled) return 'text-[#2A3D25]';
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

  return (
    <>
      <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${getNavbarClass()}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className={`text-3xl font-extrabold tracking-tight ${getLogoClass()}`}>Grab&Go</Link>
            <div className="hidden md:flex items-center gap-8">
              <Link to="/" className={`${getTextClass()} hover:text-[#2A3D25] transition-colors font-medium`}>Home</Link>
              <Link to="/about" className={`${getTextClass()} hover:text-[#2A3D25] transition-colors font-medium`}>About Us</Link>
              <Link to="/browse" className={`${getTextClass()} hover:text-[#2A3D25] transition-colors font-medium`}>Browse</Link>
              {isLoggedIn && <Link to="/dashboard" className={`${getTextClass()} hover:text-[#2A3D25] transition-colors font-medium`}>Dashboard</Link>}
            </div>
            <div className="hidden md:flex items-center gap-3">
              <button onClick={toggleDarkMode} className="p-2 rounded-lg hover:bg-white/10">
                {darkMode ? <Sun size={20} className={getTextClass()} /> : <Moon size={20} className={getTextClass()} />}
              </button>
              {isLoggedIn && (
                <div className="relative notifications-dropdown">
                  <button onClick={() => setShowNotifications(!showNotifications)} className="relative p-2 rounded-lg hover:bg-white/10">
                    <Bell size={20} className={getTextClass()} />
                    {unreadCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                        {unreadCount > 9 ? '9+' : unreadCount}
                      </span>
                    )}
                  </button>
                  {showNotifications && (
                    <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden z-50">
                      <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                        <h3 className="font-semibold text-slate-900 dark:text-white">Notifications</h3>
                        {unreadCount > 0 && (
                          <button onClick={handleMarkAllAsRead} className="text-xs text-emerald-600 hover:text-emerald-700">Mark all as read</button>
                        )}
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="p-4 text-center text-slate-500">No notifications yet</div>
                        ) : (
                          notifications.map((notif) => (
                            <div key={notif._id} onClick={() => handleNotificationClick(notif)} className={`p-4 border-b border-slate-100 dark:border-slate-700 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors ${!notif.isRead ? 'bg-emerald-50 dark:bg-emerald-900/20' : ''}`}>
                              <p className="text-sm text-slate-700 dark:text-slate-300">{notif.message}</p>
                              <p className="text-xs text-slate-400 mt-1">{new Date(notif.createdAt).toLocaleDateString()}</p>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
              <Link to="/cart" className="relative p-2 rounded-lg hover:bg-white/10">
                <ShoppingCart size={20} className={getTextClass()} />
                {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-[#D4755B] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{cartCount}</span>}
              </Link>
              {isLoggedIn ? (
                <>
                  <span className={`text-sm ${getTextClass()} font-medium`}>Hi, {userName.split(' ')[0] || 'User'}</span>
                  <button onClick={handleLogout} className="bg-[#D4755B] hover:bg-[#c4654d] text-white px-4 py-2 rounded-full text-sm font-medium">Logout</button>
                </>
              ) : (
                <div className="flex items-center gap-3">
                  <Link to="/login" className={`px-5 py-2 rounded-full text-sm font-medium ${getLoginButtonClass()}`}>Log in</Link>
                  <Link to="/signup" className="px-5 py-2 rounded-full bg-[#2A3D25] text-white text-sm font-semibold shadow-md hover:shadow-lg">Get Started</Link>
                </div>
              )}
            </div>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-2 rounded-lg hover:bg-white/10">
              {isMobileMenuOpen ? <X className={getTextClass()} /> : <Menu className={getTextClass()} />}
            </button>
          </div>
        </div>
        {isMobileMenuOpen && (
          <div className={`md:hidden ${scrolled ? 'bg-white/95 backdrop-blur-md' : 'bg-black/90 backdrop-blur-md'} border-t`}>
            <div className="px-4 py-4 space-y-3">
              <Link to="/" className={`block py-2 font-medium ${scrolled ? 'text-gray-700' : 'text-white'}`} onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
              <Link to="/about" className={`block py-2 font-medium ${scrolled ? 'text-gray-700' : 'text-white'}`} onClick={() => setIsMobileMenuOpen(false)}>About Us</Link>
              <Link to="/browse" className={`block py-2 font-medium ${scrolled ? 'text-gray-700' : 'text-white'}`} onClick={() => setIsMobileMenuOpen(false)}>Browse</Link>
              {isLoggedIn && <Link to="/dashboard" className={`block py-2 font-medium ${scrolled ? 'text-gray-700' : 'text-white'}`} onClick={() => setIsMobileMenuOpen(false)}>Dashboard</Link>}
              <div className={`pt-4 border-t ${scrolled ? 'border-gray-200' : 'border-white/20'}`}>
                {isLoggedIn ? (
                  <>
                    <span className={`block py-2 font-medium ${scrolled ? 'text-gray-700' : 'text-white'}`}>Hi, {userName.split(' ')[0] || 'User'}</span>
                    <button onClick={handleLogout} className="w-full bg-[#D4755B] text-white py-2 rounded-full">Logout</button>
                  </>
                ) : (
                  <div className="flex flex-col gap-3">
                    <Link to="/login" className={`block text-center px-4 py-2 rounded-full ${scrolled ? 'bg-gray-100 text-gray-700' : 'bg-white/20 text-white'}`} onClick={() => setIsMobileMenuOpen(false)}>Log in</Link>
                    <Link to="/signup" className="block text-center px-4 py-2 rounded-full bg-[#2A3D25] text-white" onClick={() => setIsMobileMenuOpen(false)}>Get Started</Link>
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