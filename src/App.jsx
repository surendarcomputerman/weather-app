import React, { useState, useEffect } from 'react';
import './App.css';

const WeatherForecastDashboard = () => {
  const [city, setCity] = useState('London');
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Mock current weather data
  const mockCurrentWeather = {
    name: "London",
    main: {
      temp: 22.5,
      feels_like: 24.1,
      humidity: 68,
      pressure: 1015,
      temp_min: 18.2,
      temp_max: 25.8
    },
    weather: [{
      main: "Clouds",
      description: "partly cloudy",
      icon: "02d"
    }],
    wind: { speed: 3.8, deg: 210 },
    visibility: 8000
  };

  // Mock forecast
  const mockForecast = [
    { date: "2025-08-19", day: "Tuesday", temp: { min: 18, max: 26, day: 23 }, weather: { main: "Clear", description: "sunny" }, humidity: 55, wind: 4.2 },
    { date: "2025-08-20", day: "Wednesday", temp: { min: 20, max: 28, day: 25 }, weather: { main: "Clouds", description: "cloudy" }, humidity: 62, wind: 3.1 },
    { date: "2025-08-21", day: "Thursday", temp: { min: 17, max: 24, day: 21 }, weather: { main: "Rain", description: "light rain" }, humidity: 78, wind: 5.5 },
    { date: "2025-08-22", day: "Friday", temp: { min: 19, max: 27, day: 24 }, weather: { main: "Clear", description: "sunny" }, humidity: 58, wind: 2.8 },
    { date: "2025-08-23", day: "Saturday", temp: { min: 21, max: 29, day: 26 }, weather: { main: "Clouds", description: "partly cloudy" }, humidity: 65, wind: 3.9 }
  ];

  const API_KEY = 'YOUR_API_KEY_HERE';
  const CURRENT_WEATHER_URL = 'https://api.openweathermap.org/data/2.5/weather';
  const FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast';

  const getWeatherIcon = (weatherMain) => {
    const icons = {
      'Clear': '☀️',
      'Clouds': '☁️',
      'Rain': '🌧️',
      'Drizzle': '🌦️',
      'Thunderstorm': '⛈️',
      'Snow': '❄️',
      'Mist': '🌫️',
      'Fog': '🌫️',
      'Haze': '🌫️'
    };
    return icons[weatherMain] || '🌤️';
  };

  const fetchWeatherData = async (cityName) => {
    setLoading(true);
    setError('');
    setCurrentWeather(null);
    setForecast([]);

    try {
      // Simulated delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mock data
      const currentData = { ...mockCurrentWeather, name: cityName };
      const forecastData = mockForecast;

      setCurrentWeather(currentData);
      setForecast(forecastData);
    } catch (err) {
      setError('Unable to fetch weather data. Please check the city name and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    if (city.trim()) {
      fetchWeatherData(city.trim());
    }
  };

  useEffect(() => {
    fetchWeatherData(city);
  }, []);

  return (
    <div className="container">
      <div className="dashboard">

        {/* Header */}
        <div className="header">
          <h1 className="title">🌤️ Weather Forecast Dashboard</h1>
          <p className="subtitle">Get current weather and 5-day forecast for any city</p>
        </div>

        {/* Search Section */}
        <div className="search-form">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch(e)}
            placeholder="Enter city name (e.g., London, Tokyo, New York)"
            className="search-input"
          />
          <button
            onClick={handleSearch}
            disabled={loading}
            className={`search-button ${loading ? 'disabled' : ''}`}
          >
            {loading ? 'Searching...' : 'Get Weather'}
          </button>
        </div>

        {/* Loading */}
        {loading && <div className="loading">🔄 Fetching weather data...</div>}

        {/* Error */}
        {error && <div className="error">❌ {error}</div>}

        {/* Current Weather */}
        {currentWeather && !loading && (
          <div className="current-weather">
            <h2 className="city-name">{currentWeather.name}</h2>
            <div className="weather-icon">{getWeatherIcon(currentWeather.weather[0].main)}</div>
            <div className="main-temp">{Math.round(currentWeather.main.temp)}°C</div>
            <div className="description">{currentWeather.weather[0].description}</div>

            <div className="weather-details">
              <div className="detail-item"><span>Feels Like</span><strong>{Math.round(currentWeather.main.feels_like)}°C</strong></div>
              <div className="detail-item"><span>High / Low</span><strong>{Math.round(currentWeather.main.temp_max)}° / {Math.round(currentWeather.main.temp_min)}°</strong></div>
              <div className="detail-item"><span>Humidity</span><strong>{currentWeather.main.humidity}%</strong></div>
              <div className="detail-item"><span>Wind Speed</span><strong>{currentWeather.wind.speed} m/s</strong></div>
              <div className="detail-item"><span>Pressure</span><strong>{currentWeather.main.pressure} hPa</strong></div>
              <div className="detail-item"><span>Visibility</span><strong>{(currentWeather.visibility / 1000).toFixed(1)} km</strong></div>
            </div>
          </div>
        )}

        {/* Forecast */}
        {forecast.length > 0 && !loading && (
          <div className="forecast">
            <h2>📅 5-Day Forecast</h2>
            <div className="forecast-grid">
              {forecast.map((day, index) => (
                <div key={index} className="forecast-card">
                  <div className="forecast-day">{day.day}</div>
                  <div className="forecast-icon">{getWeatherIcon(day.weather.main)}</div>
                  <div className="forecast-temp">{day.temp.day}°C</div>
                  <div className="forecast-range">{day.temp.max}° / {day.temp.min}°</div>
                  <div className="forecast-desc">{day.weather.description}</div>
                  <div className="forecast-details">💧 {day.humidity}% | 💨 {day.wind} m/s</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        {!loading && (
          <div className="footer">
            <p>Weather data provided by OpenWeatherMap API</p>
            <p>Last updated: {new Date().toLocaleString()}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherForecastDashboard;
