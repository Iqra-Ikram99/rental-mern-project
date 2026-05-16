/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Primary Brand Colors
        'brand-primary': '#006557',
        'brand-primary-dark': '#004d42',
        'brand-primary-light': '#008573',
        
        // Background Light Color
        'brand-light': '#D9F2EF',
        'brand-light-dark': '#c5e6e2',
        
        // Neutral Colors
        'neutral': '#F1F5F9',
        'neutral-dark': '#E2E8F0',
        'neutral-light': '#F8FAFC',
        
        // Text Colors
        'text-primary': '#0F172A',
        'text-secondary': '#475569',
        'text-tertiary': '#64748B',
        'text-light': '#FFFFFF',
        
        // Functional Colors
        'success': '#10B981',
        'warning': '#F59E0B',
        'error': '#EF4444',
      },
    },
  },
  plugins: [],
}