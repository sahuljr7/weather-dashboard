// components/RecentSearches.jsx
import React from 'react';

const RecentSearches = ({ searches, onSelect, darkMode }) => {
  if (searches.length === 0) return null;

  return (
    <div className="mt-6">
      <h3 className={`font-semibold mb-3 ${
        darkMode ? 'text-gray-300' : 'text-gray-700'
      }`}>
        Recent Searches
      </h3>
      <div className="space-y-2">
        {searches.map((search, index) => (
          <button
            key={index}
            onClick={() => onSelect(search.city)}
            className={`w-full text-left p-3 rounded-lg transition-all duration-300 hover:scale-105 ${
              darkMode
                ? 'bg-gray-700/50 hover:bg-gray-600/50 text-white'
                : 'bg-white/50 hover:bg-white/70 text-gray-800'
            } backdrop-blur-sm border ${
              darkMode ? 'border-gray-600' : 'border-white/20'
            } shadow-sm`}
          >
            <div className="flex justify-between items-center">
              <span className="font-medium">{search.city}</span>
              <span className={`text-xs ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {new Date(search.timestamp).toLocaleDateString()}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default RecentSearches;