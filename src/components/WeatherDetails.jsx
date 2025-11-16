import React from 'react';

const WeatherDetails = ({ weatherData, darkMode }) => {
  const { main, wind, sys } = weatherData;

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const details = [
    {
      label: 'Humidity',
      value: `${main.humidity}%`,
      icon: '💧'
    },
    {
      label: 'Wind Speed',
      value: `${wind.speed} m/s`,
      icon: '💨'
    },
    {
      label: 'Pressure',
      value: `${main.pressure} hPa`,
      icon: '📊'
    },
    {
      label: 'Feels Like',
      value: `${Math.round(main.feels_like)}°C`,
      icon: '🌡️'
    },
    {
      label: 'Sunrise',
      value: formatTime(sys.sunrise),
      icon: '🌅'
    },
    {
      label: 'Sunset',
      value: formatTime(sys.sunset),
      icon: '🌇'
    }
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {details.map((detail, index) => (
        <div
          key={index}
          className={`p-4 rounded-xl transition-all duration-300 hover:scale-105 ${
            darkMode 
              ? 'bg-gray-800/50 hover:bg-gray-700/50' 
              : 'bg-white/50 hover:bg-white/70'
          } backdrop-blur-sm border ${
            darkMode ? 'border-gray-700' : 'border-white/20'
          }`}
        >
          <div className="flex items-center space-x-3">
            <span className="text-2xl">{detail.icon}</span>
            <div>
              <div className={`text-sm ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {detail.label}
              </div>
              <div className={`font-semibold ${
                darkMode ? 'text-white' : 'text-gray-800'
              }`}>
                {detail.value}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default WeatherDetails;