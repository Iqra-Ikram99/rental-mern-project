/** 
 * Heading.jsx
 * Reusable heading component for the Grab&Go rental marketplace
 * Supports h1 to h6 with Tailwind typography
 * Can be used as props in any page/section
 */
import React from 'react';

const Heading = ({
  level = 1,
  children,
  className = '',
  center = false,
  gradient = false,
  ...props
}) => {
  const Tag = `h${level}`;
  const baseClasses = 'font-bold tracking-tight';
  
  const textColorClasses = gradient 
    ? 'bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent'
    : 'text-slate-900';

  const sizeClasses = {
    1: 'text-4xl md:text-5xl lg:text-6xl',
    2: 'text-3xl md:text-4xl',
    3: 'text-2xl md:text-3xl',
    4: 'text-xl md:text-2xl',
    5: 'text-lg md:text-xl',
    6: 'text-base md:text-lg',
  };

  const alignmentClass = center ? 'text-center' : '';

  return (
    <Tag 
      className={`${baseClasses} ${sizeClasses[level]} ${textColorClasses} ${alignmentClass} ${className}`} 
      {...props}
    >
      {children}
    </Tag>
  );
};

export default Heading;