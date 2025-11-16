import React, { useState, useEffect, useCallback } from 'react';

const SearchBar = ({ value, onChange, onSearch, debouncedValue, darkMode }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Mock city data - moved inside component to avoid dependency issue
  const cityDatabase = [
    "New York", "London", "Tokyo", "Paris", "Sydney", "Berlin", "Mumbai",
    "Singapore", "Dubai", "Toronto", "Moscow", "Cairo", "Beijing", "Rome",
    "Madrid", "Seoul", "Bangkok", "Mexico City", "Istanbul", "Rio de Janeiro"
  ];

  // Use useCallback to memoize the filter function
  const getFilteredSuggestions = useCallback((searchValue) => {
    if (searchValue.length > 2) {
      return cityDatabase.filter(city =>
        city.toLowerCase().includes(searchValue.toLowerCase())
      ).slice(0, 5);
    }
    return [];
  }, []); // cityDatabase is now defined inside the component

  useEffect(() => {
    const filtered = getFilteredSuggestions(debouncedValue);
    setSuggestions(filtered);
    setShowSuggestions(filtered.length > 0);
  }, [debouncedValue, getFilteredSuggestions]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value.trim()) {
      onSearch(value.trim());
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    onChange(suggestion);
    onSearch(suggestion);
    setShowSuggestions(false);
  };

  return (
    <div className="relative">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Search for a city..."
            className={`w-full pl-12 pr-4 py-4 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:scale-105 ${
              darkMode
                ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-blue-400'
                : 'bg-white border-gray-200 text-gray-800 placeholder-gray-500 focus:border-blue-500'
            } shadow-lg`}
          />
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
            <svg className={`w-5 h-5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <button
            type="submit"
            className={`absolute right-2 top-1/2 transform -translate-y-1/2 px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 ${
              darkMode
                ? 'bg-blue-600 hover:bg-blue-500 text-white'
                : 'bg-blue-500 hover:bg-blue-600 text-white'
            } shadow-md`}
          >
            Search
          </button>
        </div>
      </form>

      {/* Suggestions Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div className={`absolute top-full left-0 right-0 mt-2 rounded-xl shadow-2xl border z-50 ${
          darkMode 
            ? 'bg-gray-800 border-gray-700' 
            : 'bg-white border-gray-200'
        }`}>
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className={`w-full text-left px-4 py-3 transition-colors duration-200 ${
                darkMode
                  ? 'hover:bg-gray-700 text-white border-b border-gray-700 last:border-b-0'
                  : 'hover:bg-blue-50 text-gray-800 border-b border-gray-100 last:border-b-0'
              } first:rounded-t-xl last:rounded-b-xl`}
            >
              <div className="flex items-center space-x-3">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{suggestion}</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;