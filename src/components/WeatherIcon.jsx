// components/WeatherIcon.jsx
import React from 'react';

const WeatherIcon = ({ condition, description, className = "w-16 h-16" }) => {
  const getIcon = () => {
    const time = new Date().getHours();
    const isDay = time > 6 && time < 20;

    switch (condition.toLowerCase()) {
      case 'clear':
        return isDay ? '☀️' : '🌙';
      case 'clouds':
        return description.includes('few') ? '🌤️' : '☁️';
      case 'rain':
        return description.includes('light') ? '🌦️' : '🌧️';
      case 'drizzle':
        return '🌧️';
      case 'thunderstorm':
        return '⛈️';
      case 'snow':
        return '❄️';
      case 'mist':
      case 'fog':
      case 'haze':
        return '🌫️';
      default:
        return '🌈';
    }
  };

  return (
    <div className={`text-6xl ${className} animate-pulse-slow`}>
      {getIcon()}
    </div>
  );
};

export default WeatherIcon;