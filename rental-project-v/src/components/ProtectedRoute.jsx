// src/components/ProtectedRoute.jsx
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  // Get auth data from localStorage
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const token = localStorage.getItem("token");

  // If not logged in OR no token, redirect to login
  if (!isLoggedIn || !token) {
    return <Navigate to="/login" replace />;
  }

  // If authenticated, show the protected page
  return children;
};

export default ProtectedRoute;