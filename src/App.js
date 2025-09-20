import React, { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Get coordinates from city name
  const getCoordinates = async (cityName) => {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        cityName
      )}&count=1`
    );
    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      throw new Error(
        "City not found. Please check the spelling and try again."
      );
    }

    return {
      latitude: data.results[0].latitude,
      longitude: data.results[0].longitude,
      name: data.results[0].name,
      country: data.results[0].country,
    };
  };

  // Get weather data
  const getWeatherData = async (latitude, longitude) => {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`
    );
    const data = await response.json();
    return data.current;
  };

  // Weather description mapping
  const getWeatherDescription = (code) => {
    const weatherCodes = {
      0: "Clear sky",
      1: "Mainly clear",
      2: "Partly cloudy",
      3: "Overcast",
      45: "Fog",
      48: "Depositing rime fog",
      51: "Light drizzle",
      53: "Moderate drizzle",
      55: "Dense drizzle",
      61: "Slight rain",
      63: "Moderate rain",
      65: "Heavy rain",
      71: "Slight snow",
      73: "Moderate snow",
      75: "Heavy snow",
      80: "Light rain showers",
      81: "Moderate rain showers",
      82: "Heavy rain showers",
      95: "Thunderstorm",
      96: "Thunderstorm with light hail",
      99: "Thunderstorm with heavy hail",
    };
    return weatherCodes[code] || "Unknown weather condition";
  };

  // Weather icon mapping
  const getWeatherIcon = (code) => {
    if (code === 0 || code === 1) return "☀️";
    if (code === 2 || code === 3) return "⛅";
    if (code === 45 || code === 48) return "🌫️";
    if (code >= 51 && code <= 55) return "🌦️";
    if (code >= 61 && code <= 65) return "🌧️";
    if (code >= 71 && code <= 75) return "❄️";
    if (code >= 80 && code <= 82) return "🌦️";
    if (code >= 95 && code <= 99) return "⛈️";
    return "🌤️";
  };

  // Handle search
  const handleSearch = async () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const coordinates = await getCoordinates(city);
      const weatherData = await getWeatherData(
        coordinates.latitude,
        coordinates.longitude
      );

      setWeather({
        location: `${coordinates.name}, ${coordinates.country}`,
        temperature: Math.round(weatherData.temperature_2m),
        humidity: weatherData.relative_humidity_2m,
        windSpeed: weatherData.wind_speed_10m,
        description: getWeatherDescription(weatherData.weather_code),
        icon: getWeatherIcon(weatherData.weather_code),
      });
    } catch (err) {
      setError(
        err.message || "Failed to fetch weather data. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="weather-app">
      <div className="container">
        {/* Header */}
        <header className="app-header">
          <h1 className="app-title">Weather Now</h1>
          <p className="app-subtitle">
            Get current weather conditions for any city worldwide
          </p>
        </header>

        {/* Search */}
        <div className="search-section">
          <div className="input-group">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Enter city name (e.g., London, Tokyo, New York)"
              className="city-input"
            />
            <button
              onClick={handleSearch}
              disabled={loading}
              className={`search-button ${loading ? "loading" : ""}`}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Searching...
                </>
              ) : (
                "Get Weather"
              )}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="error-message">
            <span className="error-icon">⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Fetching weather data...</p>
          </div>
        )}

        {/* Weather Result */}
        {weather && (
          <div className="weather-card">
            <div className="weather-header">
              <div className="location-info">
                <h2 className="location">{weather.location}</h2>
              </div>
              <div className="weather-icon">{weather.icon}</div>
            </div>

            <div className="weather-main">
              <div className="temperature">{weather.temperature}°C</div>
              <div className="description">{weather.description}</div>
            </div>

            <div className="weather-details">
              <div className="detail-item">
                <div className="detail-icon">💧</div>
                <div className="detail-info">
                  <span className="detail-label">Humidity</span>
                  <span className="detail-value">{weather.humidity}%</span>
                </div>
              </div>
              <div className="detail-item">
                <div className="detail-icon">💨</div>
                <div className="detail-info">
                  <span className="detail-label">Wind Speed</span>
                  <span className="detail-value">{weather.windSpeed} km/h</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="app-footer">
          <p>Powered by Open-Meteo API</p>
        </footer>
      </div>
    </div>
  );
}

export default App;