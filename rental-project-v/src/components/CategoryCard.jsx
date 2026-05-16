// src/components/CategoryCard.jsx
import { useEffect, useRef, useState } from 'react';

const CategoryCard = ({ name, Icon, onClick, index = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);

  // Map display names to actual category names used in your app
  const getActualCategoryName = (displayName) => {
    const categoryMap = {
      'Vehicles': 'Vehicles',
      'Property & Land': 'Property',
      'Property': 'Property',
      'Electronics': 'Electronics',
      'Furniture': 'Furniture',
      'Tools & Equipment': 'Tools & Equipment',
      'Others': 'Other'
    };
    return categoryMap[displayName] || displayName;
  };

  const getCategoryStyle = (categoryName) => {
    const styles = {
      'Vehicles': { bg: '#E0F2FE', icon: '#0284C7', darkBg: '#1E3A5F', darkIcon: '#60A5FA', text: 'Rent the best cars' },
      'Property & Land': { bg: '#DCFCE7', icon: '#16A34A', darkBg: '#1A3A2A', darkIcon: '#4ADE80', text: 'Find your dream home' },
      'Property': { bg: '#DCFCE7', icon: '#16A34A', darkBg: '#1A3A2A', darkIcon: '#4ADE80', text: 'Find your dream home' },
      'Electronics': { bg: '#F3E8FF', icon: '#9333EA', darkBg: '#2E1A4A', darkIcon: '#C084FC', text: 'Latest gadgets' },
      'Furniture': { bg: '#FFEDD5', icon: '#EA580C', darkBg: '#3A1F0A', darkIcon: '#FB923C', text: 'Style your space' },
      'Tools & Equipment': { bg: '#FEE2E2', icon: '#DC2626', darkBg: '#3A1A1A', darkIcon: '#F87171', text: 'Get the job done' },
      'Others': { bg: '#E0E7FF', icon: '#4F46E5', darkBg: '#1E1A4A', darkIcon: '#818CF8', text: 'Explore more' },
    };
    return styles[categoryName] || styles['Others'];
  };

  const style = getCategoryStyle(name);
  
  const [isDark, setIsDark] = useState(false);
  
  useEffect(() => {
    const checkDark = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };
    
    checkDark();
    
    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleClick = () => {
    // Pass the actual category name to the parent
    const actualCategory = getActualCategoryName(name);
    if (onClick) {
      onClick(actualCategory);
    }
  };

  return (
    <div
      ref={cardRef}
      onClick={handleClick}
      className={`cursor-pointer transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="group bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 text-center hover:shadow-lg dark:hover:shadow-slate-800 transition-all duration-300 hover:-translate-y-1 hover:bg-[#2A3D25]/5">
        <div 
          className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
          style={{ backgroundColor: isDark ? style.darkBg : style.bg }}
        >
          {Icon && <Icon size={34} style={{ color: isDark ? style.darkIcon : style.icon }} />}
        </div>
        
        <h3 className="text-slate-900 dark:text-white font-semibold text-base mb-1 group-hover:text-[#2A3D25] transition-colors">
          {name}
        </h3>
        
        <p className="text-slate-500 dark:text-slate-400 text-xs group-hover:text-slate-600 transition-colors">
          {style.text}
        </p>
      </div>
    </div>
  );
};

export default CategoryCard;