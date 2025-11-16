// components/ErrorMessage.jsx
import React from 'react';

const ErrorMessage = ({ message, darkMode }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className={`text-6xl mb-4 ${
        darkMode ? 'text-red-400' : 'text-red-500'
      }`}>
        ⚠️
      </div>
      <h3 className={`text-2xl font-semibold mb-2 ${
        darkMode ? 'text-white' : 'text-gray-800'
      }`}>
        Oops! Something went wrong
      </h3>
      <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
        {message}
      </p>
      <p className={`mt-2 text-sm ${
        darkMode ? 'text-gray-400' : 'text-gray-500'
      }`}>
        Please check the city name and try again
      </p>
    </div>
  );
};

export default ErrorMessage;