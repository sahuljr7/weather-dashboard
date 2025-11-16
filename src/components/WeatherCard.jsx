// components/WeatherCard.jsx
import React from 'react';
import WeatherIcon from './WeatherIcon';
import WeatherDetails from './WeatherDetails';

const WeatherCard = ({ weatherData, darkMode, onRefresh }) => {
  const { name, main, weather, sys } = weatherData;
  const currentWeather = weather[0];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className={`text-3xl md:text-4xl font-bold mb-2 ${
            darkMode ? 'text-white' : 'text-gray-800'
          }`}>
            {name}, {sys.country}
          </h2>
          <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
            {getGreeting()} • {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
        <button
          onClick={onRefresh}
          className={`p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
            darkMode
              ? 'bg-gray-700 hover:bg-gray-600 text-white'
              : 'bg-white hover:bg-gray-100 text-gray-800'
          } shadow-lg`}
          title="Refresh weather"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>

      {/* Main Weather Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Temperature and Icon */}
        <div className={`rounded-2xl p-8 text-center ${
          darkMode 
            ? 'bg-gradient-to-br from-blue-900/50 to-purple-900/50' 
            : 'bg-gradient-to-br from-blue-400/20 to-cyan-400/20'
        }`}>
          <div className="flex flex-col items-center justify-center space-y-4">
            <WeatherIcon 
              condition={currentWeather.main} 
              description={currentWeather.description}
              className="w-32 h-32"
            />
            <div className="text-center">
              <div className={`text-6xl md:text-7xl font-bold ${
                darkMode ? 'text-white' : 'text-gray-800'
              }`}>
                {Math.round(main.temp)}°C
              </div>
              <div className={`text-xl mt-2 capitalize ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {currentWeather.description}
              </div>
              <div className={`text-lg mt-1 ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                Feels like {Math.round(main.feels_like)}°C
              </div>
            </div>
          </div>
        </div>

        {/* Weather Details - Desktop */}
        <div className="hidden lg:block">
          <WeatherDetails weatherData={weatherData} darkMode={darkMode} />
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;