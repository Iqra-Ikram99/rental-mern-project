// src/pages/Signup.jsx
// What this file does: Lets new users create an account
// Where it connects to: Login.jsx (to sign in after), Browse.jsx (goes here after signup),
//                        api service (sends data to backend), ProtectedRoute.jsx (checks login)

import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import InputField from '../components/InputField';
import Button from '../components/Button';
import api from '../services/api';

const Signup = () => {
  const navigate = useNavigate(); // Helps us move between pages

  // Form data - holds what user types
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  
  const [errors, setErrors] = useState({});      // Holds error messages
  const [loading, setLoading] = useState(false);  // Shows loading spinner
  const [serverError, setServerError] = useState(''); // Backend error message
  const [successMessage, setSuccessMessage] = useState(''); // Success message

  // When page loads, check if already logged in
  useEffect(() => {
    const token = localStorage.getItem('token');
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (token && isLoggedIn) {
      navigate('/browse'); // Already logged in? Send to browse page
    }
  }, [navigate]);

  // Runs when user types in any input box
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    
    // Clear error for this field when user starts fixing it
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
    
    // Clear any old messages
    setServerError('');
    setSuccessMessage('');
  };

  // Check if all inputs are correct before sending to backend
  const validateForm = () => {
    const newErrors = {};
    
    // Full name check
    if (!formData.fullName) {
      newErrors.fullName = 'Full name is required';
    } else if (formData.fullName.length < 2) {
      newErrors.fullName = 'Name must be at least 2 characters';
    }
    
    // Email check
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    // Phone check
    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s-]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Phone number is invalid';
    }
    
    // Password check
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    // Confirm password check
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    return newErrors;
  };

  // Runs when user clicks "Sign Up" button
  const handleSubmit = async (e) => {
    e.preventDefault(); // Don't refresh the page
    
    // Check for errors first
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return; // Stop if there are errors
    }

    setLoading(true); // Show loading spinner
    setServerError('');
    setSuccessMessage('');

    try {
      // Send user data to backend
      const response = await api.post('/auth/register', {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
      });

      const { token, user } = response.data;
      
      // Save login info to browser's storage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('isLoggedIn', 'true');
      
      // Tell other parts of app (like Navbar) that user logged in
      window.dispatchEvent(new Event('authChanged'));
      
      setSuccessMessage('Account created successfully! Redirecting...');
      
      // Wait 2 seconds then go to browse page
      setTimeout(() => {
        navigate('/browse');
      }, 2000);
      
    } catch (error) {
      console.error('Signup error:', error);
      
      // Show different error messages based on what went wrong
      if (error.response) {
        setServerError(error.response.data.message || 'Registration failed. Please try again.');
      } else if (error.request) {
        setServerError('Network error. Please check your connection.');
      } else {
        setServerError('An error occurred. Please try again.');
      }
    } finally {
      setLoading(false); // Hide loading spinner
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#f5f5dc] via-[#faf9f6] to-[#f0f0e8] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        
        {/* Header with logo and title */}
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-[#2A3D25] rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-2xl">G</span>
            </div>
            <span className="text-2xl font-bold text-gray-800">Grab&Go</span>
          </Link>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Create Account</h2>
          <p className="text-gray-500">Join Grab&Go and start renting smarter</p>
          <div className="w-16 h-1 bg-[#2A3D25] rounded-full mx-auto mt-4"></div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          
          {/* Show error message if backend sends one */}
          {serverError && (
            <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm text-center">{serverError}</p>
            </div>
          )}
          
          {/* Show success message after signup */}
          {successMessage && (
            <div className="mb-6 p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-600 text-sm text-center">{successMessage}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Full name input */}
            <InputField
              label="Full Name"
              type="text"
              name="fullName"
              placeholder="User Name"
              value={formData.fullName}
              onChange={handleChange}
              error={errors.fullName}
              required
              icon="user"
            />

            {/* Email input */}
            <InputField
              label="Email Address"
              type="email"
              name="email"
              placeholder="user@example.com"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              required
              icon="email"
            />

            {/* Phone input */}
            <InputField
              label="Phone Number"
              type="tel"
              name="phone"
              placeholder="+92 300 1234567"
              value={formData.phone}
              onChange={handleChange}
              error={errors.phone}
              required
              icon="phone"
            />

            {/* Password input */}
            <InputField
              label="Password"
              type="password"
              name="password"
              placeholder="Create a strong password"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              required
              icon="password"
            />

            {/* Confirm password input */}
            <InputField
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
              required
              icon="password"
            />

            {/* Terms agreement checkbox */}
            <div className="mb-4">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-[#2A3D25] rounded border-gray-300 focus:ring-[#2A3D25]"
                  required
                />
                <span className="ml-2 text-sm text-gray-600">
                  I agree to the{' '}
                  <Link to="/terms" className="text-[#2A3D25] hover:text-[#1E3D1A]">
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link to="/privacy" className="text-[#2A3D25] hover:text-[#1E3D1A]">
                    Privacy Policy
                  </Link>
                </span>
              </label>
            </div>

            {/* Submit button */}
            <Button type="submit" variant="primary" fullWidth loading={loading}>
              Sign Up
            </Button>
          </form>

          {/* Link to login page for existing users */}
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Already have an account?{' '}
              <Link to="/login" className="text-[#2A3D25] font-semibold hover:text-[#1E3D1A] transition-colors">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;