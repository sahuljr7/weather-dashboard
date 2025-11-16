import React, { useState, useEffect, useCallback } from 'react';
import useFetch from '../hooks/useFetch';
import useLocalStorage from '../hooks/useLocalStorage';
import useDebounce from '../hooks/useDebounce';
import useWindowSize from '../hooks/useWindowSize';
import SearchBar from './SearchBar';
import WeatherCard from './WeatherCard';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';
import RecentSearches from './RecentSearches';
import ThemeToggle from './ThemeToggle';
import WeatherDetails from './WeatherDetails';

const WeatherDashboard = () => {
  const [city, setCity] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [recentSearches, setRecentSearches] = useLocalStorage('recentSearches', []);
  const [darkMode, setDarkMode] = useLocalStorage('darkMode', false);
  const debouncedCity = useDebounce(city, 500);
  const windowSize = useWindowSize();

  const API_KEY = 'e225ddffb31c0b35a4223bc2e6cf5c2c'; // Replace with your OpenWeather API key

  // Use useCallback to memoize the URL function
  const getWeatherUrl = useCallback((cityName) => {
    return cityName 
      ? `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      : null;
  }, [API_KEY]);

  const url = getWeatherUrl(selectedCity);
  const { data: weatherData, loading, error, refetch } = useFetch(url);

  // Memoize the recent searches update function
  const updateRecentSearches = useCallback((cityName) => {
    const newSearch = {
      city: cityName,
      timestamp: new Date().toISOString(),
    };
    
    setRecentSearches(prev => {
      const filtered = prev.filter(item => item.city.toLowerCase() !== cityName.toLowerCase());
      return [newSearch, ...filtered].slice(0, 5);
    });
  }, [setRecentSearches]);

  // Add to recent searches when new city is selected
  useEffect(() => {
    if (weatherData && selectedCity) {
      updateRecentSearches(selectedCity);
    }
  }, [weatherData, selectedCity, updateRecentSearches]);

  // Apply dark mode class to document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleSearch = (searchCity) => {
    setSelectedCity(searchCity);
    setCity(searchCity);
  };

  const handleRecentSearch = (recentCity) => {
    setSelectedCity(recentCity);
    setCity(recentCity);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900' 
        : 'bg-gradient-to-br from-blue-400 via-blue-500 to-cyan-500'
    }`}>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            Weather Dashboard
          </h1>
          <p className="text-white/80 text-lg md:text-xl">
            Get real-time weather information for any city
          </p>
        </div>

        {/* Theme Toggle */}
        <div className="flex justify-end mb-6">
          <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Search & Recent */}
            <div className="lg:col-span-1 space-y-6">
              {/* Search Section */}
              <div className="glass-card rounded-2xl p-6 shadow-2xl">
                <SearchBar
                  value={city}
                  onChange={setCity}
                  onSearch={handleSearch}
                  debouncedValue={debouncedCity}
                  darkMode={darkMode}
                />
                
                {/* Recent Searches */}
                <RecentSearches
                  searches={recentSearches}
                  onSelect={handleRecentSearch}
                  darkMode={darkMode}
                />
              </div>

              {/* Additional Info for Mobile */}
              {windowSize.width < 1024 && weatherData && (
                <div className="glass-card rounded-2xl p-6 shadow-2xl">
                  <WeatherDetails weatherData={weatherData} darkMode={darkMode} />
                </div>
              )}
            </div>

            {/* Right Column - Weather Display */}
            <div className="lg:col-span-2">
              <div className="glass-card rounded-2xl p-6 shadow-2xl min-h-[500px]">
                {loading && <LoadingSpinner darkMode={darkMode} />}
                {error && <ErrorMessage message={error} darkMode={darkMode} />}
                {weatherData && !loading && (
                  <WeatherCard 
                    weatherData={weatherData} 
                    darkMode={darkMode}
                    onRefresh={refetch}
                  />
                )}
                {!weatherData && !loading && !error && (
                  <div className="text-center py-20">
                    <div className={`text-6xl mb-4 ${
                      darkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      🌤️
                    </div>
                    <h3 className={`text-2xl font-semibold mb-2 ${
                      darkMode ? 'text-white' : 'text-gray-800'
                    }`}>
                      Search for a City
                    </h3>
                    <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                      Enter a city name to get started
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherDashboard;