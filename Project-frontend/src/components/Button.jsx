// src/components/Button.jsx
// What this does: Reusable button component with different styles and loading state
// Links to: Used in every page (Login, Signup, Browse, Cart, Checkout, etc.)

import { Loader } from 'lucide-react';

const Button = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',        // NEW: sm, md, lg
  fullWidth = true,
  disabled = false,
  loading = false,
  className = '',     // NEW: allow custom classes
}) => {
  const variants = {
    primary: 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-md hover:shadow-lg',
    secondary: 'bg-white border-2 border-emerald-700 text-emerald-700 hover:bg-emerald-700 hover:text-white',
    outline: 'border-2 border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400',
    danger: 'bg-red-500 hover:bg-red-600 text-white',
  };

  const sizes = {
    sm: 'py-2 px-4 text-sm rounded-lg',
    md: 'py-3 px-6 text-base rounded-xl',
    lg: 'py-4 px-8 text-lg rounded-2xl',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        ${fullWidth ? 'w-full' : ''}
        ${sizes[size]}
        font-semibold
        transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]
        focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
        ${variants[variant]}
        ${className}
      `}
    >
      {loading ? (
        <div className="flex items-center justify-center gap-2">
          <Loader size={20} className="animate-spin" />
          <span>Loading...</span>
        </div>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;