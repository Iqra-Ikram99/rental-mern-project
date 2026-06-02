import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({
  onSearch,
  placeholder = 'Search rental items... (cars, bikes, cameras, etc.)',
  className = '',
  initialValue = '',
}) => {
  const [searchTerm, setSearchTerm] = useState(initialValue);

  useEffect(() => {
    setSearchTerm(initialValue);
  }, [initialValue]);

  const handleChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (onSearch) onSearch(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(searchTerm.trim());
  };

  return (
    <form onSubmit={handleSubmit} className={`relative w-full ${className}`}>
      <div className="relative">
        <input
          type="text"
          value={searchTerm}
          onChange={handleChange}
          placeholder={placeholder}
          className="w-full pl-12 pr-6 py-4 bg-white dark:bg-slate-800 border border-neutral-dark dark:border-slate-700 rounded-3xl text-text-primary dark:text-white placeholder:text-text-tertiary dark:placeholder:text-slate-500 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 dark:focus:ring-brand-primary/30 text-base transition-all"
        />
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-text-tertiary dark:text-slate-500" size={22} />
      </div>
    </form>
  );
};

export default SearchBar;