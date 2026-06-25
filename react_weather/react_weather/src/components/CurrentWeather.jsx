import React from 'react';

function CurrentWeather({ data, unit, convertTemp }) {
  const getWeatherIcon = (condition) => {
    const icons = {
      'Sunny': '☀️',
      'Cloudy': '⛅',
      'Rainy': '🌧️',
      'Storm': '⛈️',
      'Snowy': '❄️',
      'Partly Cloudy': '🌤️'
    };
    return icons[condition] || '🌡️';
  };

  return (
    <div className="current-weather">
      <div className="weather-main-display">
        <div className="weather-icon-large">
          {getWeatherIcon(data.condition)}
        </div>
        
        <div className="weather-temp-section">
          <h1 className="current-temp">
            {convertTemp(data.temperature)}°{unit === 'celsius' ? 'C' : 'F'}
          </h1>
          <p className="weather-condition">{data.condition}</p>
          <div className="temp-range">
            <span>↑ {convertTemp(data.weekly[0].high)}°</span>
            <span>↓ {convertTemp(data.weekly[0].low)}°</span>
          </div>
        </div>

        <div className="weather-chance">
          <span className="chance-icon">🌧️</span>
          <div className="chance-info">
            <p className="chance-label">Chance of rain</p>
            <p className="chance-value">{data.chanceOfRain}%</p>
          </div>
        </div>
      </div>

      <div className="weather-quick-info">
        <div className="quick-info-item">
          <span>💨</span>
          <div>
            <p>Wind</p>
            <p className="info-value">{data.windSpeed} km/h</p>
          </div>
        </div>
        <div className="quick-info-item">
          <span>💧</span>
          <div>
            <p>Humidity</p>
            <p className="info-value">{data.humidity}%</p>
          </div>
        </div>
        <div className="quick-info-item">
          <span>🌡️</span>
          <div>
            <p>Feels Like</p>
            <p className="info-value">{convertTemp(data.feelsLike)}°</p>
          </div>
        </div>
        <div className="quick-info-item">
          <span>☀️</span>
          <div>
            <p>UV Index</p>
            <p className="info-value">{data.uvIndex}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CurrentWeather;