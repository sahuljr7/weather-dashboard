// components/LoadingSpinner.jsx
import React from 'react';

const LoadingSpinner = ({ darkMode }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className={`w-16 h-16 border-4 rounded-full animate-spin ${
        darkMode 
          ? 'border-gray-600 border-t-blue-400' 
          : 'border-gray-300 border-t-blue-500'
      }`}></div>
      <p className={`mt-4 text-lg ${
        darkMode ? 'text-gray-300' : 'text-gray-700'
      }`}>
        Loading weather data...
      </p>
    </div>
  );
};

export default LoadingSpinner;