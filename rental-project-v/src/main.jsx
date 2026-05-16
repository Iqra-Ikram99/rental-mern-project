// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Clear any incorrect auth state for testing
// Remove this after testing
const testUser = localStorage.getItem('grabgoUser');
console.log('Current user:', testUser);

// If you want to reset to logged out state for testing, uncomment:
// localStorage.removeItem('isLoggedIn');
// localStorage.removeItem('grabgoUser');
// localStorage.removeItem('token');

// Ensure light mode
localStorage.setItem('theme', 'light');
document.documentElement.classList.remove('dark');

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)